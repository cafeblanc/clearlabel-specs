import { ClearLabelDetailUI } from "./ClearLabelDetailUI";
import { ClearLabelReadUI } from "./ClearLabelReadUI";

const DEMO_LABEL = {
    productName: "Oat Crackers",
    ingredients: "Oats, wheat, salt",
    origin: "Canada",
    allergens: "Wheat",
    expiry: "2027-06-30",
};

const DEGREES = 180 / Math.PI;
const HORIZONTAL_FOCUS_DEG = 10;
const NOD_HORIZONTAL_DEG = 15;
const VERTICAL_FOCUS_DEG = 12;
const NOD_DOWN_DEG = 2.0;
const NOD_UP_DEG = 1.5;
const NOD_LIMIT_SEC = 1.5;
const PAIR_LIMIT_SEC = 3.0;
const HORIZONTAL_GRACE_SEC = 0.6;

@component
export class ClearLabelMain extends BaseScriptComponent {
    @input camera: Camera;
    @input product: SceneObject;
    @input outline: SceneObject;
    @input readUI: ClearLabelReadUI;
    @input detailUI: ClearLabelDetailUI;

    private started = false;
    private focused = false;
    private lastHorizontalOkAt = -Infinity;
    private peakPitch: number | undefined;
    private minPitch: number | undefined;
    private firstDownAt: number | undefined;
    private downAt: number | undefined;
    private completedNods = 0;

    onAwake(): void {
        this.createEvent("OnStartEvent").bind(() => this.start());
        this.createEvent("UpdateEvent").bind(() => this.update());
    }

    private start(): void {
        if (!this.camera || !this.product || !this.outline || !this.readUI || !this.detailUI) {
            print("ClearLabelMain: wire the camera, product, outline, Read UI and detail UI.");
            return;
        }

        const camera = this.camera.getTransform();
        const view = camera.back;
        const yaw = Math.atan2(-view.x, -view.z);
        const root = this.getSceneObject().getTransform();
        root.setWorldPosition(camera.getWorldPosition());
        root.setWorldRotation(quat.angleAxis(yaw, vec3.up()));

        this.readUI.onRead.add(() => this.read());
        this.detailUI.hideDetail();
        this.started = true;
        this.update();
    }

    private update(): void {
        if (!this.started) {
            return;
        }

        const camera = this.camera.getTransform();
        const view = camera.back;
        const toProduct = this.product.getTransform().getWorldPosition().sub(camera.getWorldPosition());
        const { focused, nodHorizontalOk, viewPitchDeg } = this.isLookingAtProduct(view, toProduct);

        if (this.focused && !focused) {
            this.detailUI.hideDetail();
        }
        this.focused = focused;
        this.outline.enabled = focused;

        const now = getTime();
        if (nodHorizontalOk) {
            this.lastHorizontalOkAt = now;
        }
        this.trackNods(viewPitchDeg, now, nodHorizontalOk);
    }

    private isLookingAtProduct(
        view: vec3,
        toProduct: vec3,
    ): { focused: boolean; nodHorizontalOk: boolean; viewPitchDeg: number } {
        const viewHorizLen = Math.sqrt(view.x * view.x + view.z * view.z);
        const prodHorizLen = Math.sqrt(toProduct.x * toProduct.x + toProduct.z * toProduct.z);
        const viewPitchDeg = Math.atan2(view.y, viewHorizLen) * DEGREES;

        if (viewHorizLen < 1e-4 || prodHorizLen < 1e-4) {
            return { focused: false, nodHorizontalOk: false, viewPitchDeg };
        }

        const rawHorizDot = (view.x * toProduct.x + view.z * toProduct.z) / (viewHorizLen * prodHorizLen);
        const clampedHorizDot = Math.max(-1, Math.min(1, rawHorizDot));
        const yawDiffDeg = Math.acos(clampedHorizDot) * DEGREES;

        const prodPitchDeg = Math.atan2(toProduct.y, prodHorizLen) * DEGREES;
        const pitchDiffDeg = Math.abs(viewPitchDeg - prodPitchDeg);

        const horizontalOk = yawDiffDeg <= HORIZONTAL_FOCUS_DEG;
        const nodHorizontalOk = yawDiffDeg <= NOD_HORIZONTAL_DEG;
        const focused = horizontalOk && pitchDiffDeg <= VERTICAL_FOCUS_DEG;
        return { focused, nodHorizontalOk, viewPitchDeg };
    }

    private read(): void {
        if (this.focused) {
            this.detailUI.showDetail(DEMO_LABEL);
        }
    }

    private trackNods(pitch: number, now: number, nodHorizontalOk: boolean): void {
        if (
            (this.firstDownAt !== undefined && now - this.firstDownAt > PAIR_LIMIT_SEC) ||
            (this.downAt !== undefined && now - this.downAt > NOD_LIMIT_SEC) ||
            (!nodHorizontalOk && now - this.lastHorizontalOkAt > HORIZONTAL_GRACE_SEC)
        ) {
            this.resetNods();
        }

        if (this.peakPitch === undefined) {
            if (nodHorizontalOk) {
                this.peakPitch = pitch;
            }
            return;
        }

        if (this.downAt === undefined) {
            if (pitch > this.peakPitch) {
                this.peakPitch = pitch;
            } else if (this.peakPitch - pitch >= NOD_DOWN_DEG && nodHorizontalOk) {
                if (this.completedNods >= 1) {
                    this.resetNods();
                    print("ClearLabelMain: double nod detected -> opening label.");
                    this.read();
                } else {
                    this.firstDownAt = now;
                    this.downAt = now;
                    this.minPitch = pitch;
                    print("ClearLabelMain: nod 1 down (pitch=" + pitch.toFixed(1) + ")");
                }
            } else if (this.firstDownAt === undefined && this.peakPitch - pitch < 0.8) {
                this.peakPitch += (pitch - this.peakPitch) * Math.min(1, getDeltaTime() * 1.5);
            }
            return;
        }

        this.minPitch = Math.min(this.minPitch ?? pitch, pitch);
        if (pitch - this.minPitch >= NOD_UP_DEG && nodHorizontalOk) {
            this.downAt = undefined;
            this.minPitch = undefined;
            this.peakPitch = pitch;
            this.completedNods++;
            print("ClearLabelMain: nod 1 return (pitch=" + pitch.toFixed(1) + ")");
        }
    }

    private resetNods(): void {
        this.peakPitch = undefined;
        this.minPitch = undefined;
        this.firstDownAt = undefined;
        this.downAt = undefined;
        this.completedNods = 0;
    }
}
