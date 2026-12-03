import Event, { PublicApi } from "InteractionKit.lspkg/Utils/Event";
import { Button } from "UIKit.lspkg/Scripts/Components/Button/Button";
import { addContentToElement } from "UIKit.lspkg/Scripts/Components/Content/ElementContentFactory";
import { Ranking } from "UIKit.lspkg/Scripts/Components/TextStylePresets/TextStylePresets";

/** Builds the UIKit control on the authored ReadButton host and forwards its release. */
@component
export class ClearLabelReadUI extends BaseScriptComponent {
    @input
    @hint("Text shown on the backup reading control.")
    buttonText: string = "Read";

    private readonly readEvent = new Event<void>();
    readonly onRead: PublicApi<void> = this.readEvent.publicApi();

    onAwake(): void {
        this.createEvent("OnStartEvent").bind(() => this.setupButton());
    }

    private setupButton(): void {
        const root = this.getSceneObject();
        const buttonHost = root.getChildrenCount() > 0 ? root.getChild(0) : null;
        if (!buttonHost || buttonHost.name !== "ReadButton") {
            print("ClearLabelReadUI: missing authored ReadButton host.");
            return;
        }

        const button = buttonHost.createComponent(Button.getTypeName()) as Button;
        button.setVariant({ theme: "System3", shape: "Rectangle", style: "Primary" });
        button.size = new vec3(12, 6, 1);
        const alignCollider = (): void => {
            button.colliderFitElement = false;
            button.colliderSize = new vec3(12, 6, 1);
            button.colliderCenter = new vec3(0, 0, -0.5);
        };
        alignCollider();
        button.onInitialized.add(alignCollider);
        button.initialize();
        const content = addContentToElement(buttonHost, { text: this.buttonText || "Read" });
        content.ranking = Ranking.Title1;
        content.useTextColorOverride = true;
        content.textColorOverride = new vec4(1, 1, 1, 1);
        button.onTriggerUp.add(() => this.readEvent.invoke());
        print("ClearLabelReadUI: Read button ready.");
    }
}
