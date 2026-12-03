import {readButton, sceneObjects, visibleText} from "./ClearLabelScenarios"
import WorldCameraFinderProvider from "InteractionKit.lspkg/Providers/CameraProvider/WorldCameraFinderProvider"
import {Scenario} from "Leaf.lspkg/Scenarios/scenario/Scenario"
import {expect} from "Leaf.lspkg/Utils/common/Expect"
import {sleep} from "Leaf.lspkg/Utils/common/Utils"

@component
export class ClearLabelStartupScenario extends Scenario {
  async run(): Promise<void> {
    await sleep(1200)
    const {product, outline, read, details} = sceneObjects()
    expect(product.isEnabledInHierarchy, "The product is visible at startup").toBe(true)
    const camera = WorldCameraFinderProvider.getInstance().getComponent().getTransform()
    const toProduct = product.getTransform().getWorldPosition().sub(camera.getWorldPosition())
    const alignment = camera.back.dot(toProduct.normalize())
    expect(outline.isEnabledInHierarchy, `The outline is visible at startup (gaze alignment ${alignment.toFixed(3)})`).toBe(true)
    expect(readButton(read).getSceneObject().isEnabledInHierarchy, "The Read button is visible at startup").toBe(true)
    expect(visibleText(read), "The button has the English Read label").toBe("Read")
    expect(details.isEnabledInHierarchy, "The detail panel starts hidden").toBe(false)
  }
}
