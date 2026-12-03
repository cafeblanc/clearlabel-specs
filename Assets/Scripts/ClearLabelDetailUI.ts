import { ElementContent, TextAlignment, TextSizing } from "UIKit.lspkg/Scripts/Components/Content/ElementContent";
import { addContentToElement } from "UIKit.lspkg/Scripts/Components/Content/ElementContentFactory";
import { Frame } from "UIKit.lspkg/Scripts/Components/Frame/Frame";
import { FlexItem } from "UIKit.lspkg/Scripts/Components/Layout2D/Flex/FlexItem";
import { FlexLayout } from "UIKit.lspkg/Scripts/Components/Layout2D/Flex/FlexLayout";
import { FlexAlign, FlexDirection, FlexJustify } from "UIKit.lspkg/Scripts/Components/Layout2D/Flex/FlexTypes";
import { Ranking } from "UIKit.lspkg/Scripts/Components/TextStylePresets/TextStylePresets";
import { CanvasController } from "UIKit.lspkg/Scripts/Utility/CanvasController";

type ProductLabel = {
    productName: string;
    ingredients: string;
    origin: string;
    allergens: string;
    expiry: string;
};

const ROWS = [
    { host: "ProductName", prefix: "", key: "productName", height: 4.2, ranking: Ranking.Title2, emphasized: false },
    { host: "Ingredients", prefix: "Ingredients: ", key: "ingredients", height: 3.55, ranking: Ranking.HeadlineXL, emphasized: false },
    { host: "Origin", prefix: "Origin: ", key: "origin", height: 3.55, ranking: Ranking.Title1, emphasized: false },
    { host: "Allergens", prefix: "Allergens: ", key: "allergens", height: 3.55, ranking: Ranking.Title1, emphasized: true },
    { host: "Expiry", prefix: "Expiry: ", key: "expiry", height: 3.55, ranking: Ranking.Title2, emphasized: true },
] as const;
const PANEL_WIDTH = 24;
const PANEL_HEIGHT = 20;
const SIDE_PADDING = 0.75;
const ROW_WIDTH = PANEL_WIDTH - 2 * SIDE_PADDING;

/** Renders a read-only product label in an authored world-space panel. */
@component
export class ClearLabelDetailUI extends BaseScriptComponent {
    private labels: ElementContent[] = [];
    private layout: FlexLayout | null = null;
    private data: ProductLabel | null = null;
    private ready = false;

    onAwake(): void {
        const root = this.getSceneObject();
        const contentHost = this.findChild(root, "LabelContent");
        if (!contentHost) {
            print("ClearLabelDetailUI: missing authored LabelContent host.");
            return;
        }
        const rowHosts = ROWS.map(row => this.findChild(contentHost, row.host));
        if (rowHosts.some(host => !host)) {
            print("ClearLabelDetailUI: missing one or more authored label rows.");
            return;
        }

        new CanvasController(root).ensure(new vec2(PANEL_WIDTH, PANEL_HEIGHT));
        const position = contentHost.getTransform().getLocalPosition();
        contentHost.getTransform().setLocalPosition(new vec3(position.x, position.y, 0.55));
        const layout = contentHost.createComponent(FlexLayout.getTypeName()) as FlexLayout;
        this.layout = layout;
        layout.width = PANEL_WIDTH;
        layout.height = PANEL_HEIGHT;
        layout.direction = FlexDirection.Column;
        layout.justifyContent = FlexJustify.Center;
        layout.alignItems = FlexAlign.Stretch;
        layout.paddingLeft = SIDE_PADDING;
        layout.paddingRight = SIDE_PADDING;
        layout.rowGap = 0.3;

        this.labels = ROWS.map((row, index) => {
            const host = rowHosts[index]!;
            const label = addContentToElement(host, {
                textAlignment: TextAlignment.Left,
                textSizing: TextSizing.Fit,
                sizeOverride: new vec2(ROW_WIDTH, row.height),
            });
            label.ranking = row.ranking;
            label.useTextColorOverride = true;
            label.textColorOverride = row.emphasized ? new vec4(1, 0.94, 0.1, 1) : new vec4(1, 1, 1, 1);
            const item = host.createComponent(FlexItem.getTypeName()) as FlexItem;
            item.overrideWidth = ROW_WIDTH;
            item.overrideHeight = row.height;
            item.flexShrink = 0;
            return label;
        });
        layout.refreshChildren();

        const frame = root.createComponent(Frame.getTypeName()) as Frame;
        frame.autoShowHide = false;
        frame.autoScaleContent = false;
        frame.allowScaling = false;
        frame.allowTranslation = false;
        frame.setInteractionSuppressed(true);
        frame.onInitialized.add(() => {
            frame.margin = 0;
            frame.innerSize = new vec2(PANEL_WIDTH, PANEL_HEIGHT);
            this.ready = true;
            this.render();
            print("ClearLabelDetailUI: label panel ready.");
        });
    }

    showDetail(data: ProductLabel): void {
        this.data = data;
        this.render();
    }

    hideDetail(): void {
        this.data = null;
        this.render();
    }

    private findChild(parent: SceneObject, name: string): SceneObject | null {
        for (let index = 0; index < parent.getChildrenCount(); index++) {
            const child = parent.getChild(index);
            if (child.name === name) {
                return child;
            }
        }
        return null;
    }

    private render(): void {
        if (!this.ready) {
            return;
        }
        const data = this.data;
        this.getSceneObject().enabled = data !== null;
        if (data) {
            ROWS.forEach((row, index) => {
                this.labels[index].text = row.prefix + data[row.key];
            });
            this.layout?.refreshChildren();
        }
    }
}
