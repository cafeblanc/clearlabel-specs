import WorldCameraFinderProvider from "InteractionKit.lspkg/Providers/CameraProvider/WorldCameraFinderProvider"
import {pressRead, sceneObjects, visibleText} from "./ClearLabelScenarios"
import {Scenario} from "Leaf.lspkg/Scenarios/scenario/Scenario"
import {expect} from "Leaf.lspkg/Utils/common/Expect"
import {sleep} from "Leaf.lspkg/Utils/common/Utils"

@component
export class ClearLabelReadScenario extends Scenario {
  async run(): Promise<void> {
    await sleep(1200)
    const {product, read, details} = sceneObjects()
    expect(details.isEnabledInHierarchy).toBe(false)
    await pressRead(read)
    expect(details.isEnabledInHierarchy).toBe(true)

    const copy = visibleText(details)
    expect(copy.includes("Oat Crackers")).toBe(true)
    for (const [heading, value] of [
      ["Ingredients", "Oats, wheat, salt"],
      ["Origin", "Canada"],
      ["Allergens", "Wheat"],
      ["Expiry", "2027-06-30"],
    ]) {
      expect(copy.includes(`${heading}: ${value}`) || copy.includes(`${heading} ${value}`)).toBe(true)
    }

    const camera = WorldCameraFinderProvider.getInstance().getComponent()
    const productCenter = camera.worldSpaceToScreenSpace(product.getTransform().getWorldPosition())
    const panelCenter = camera.worldSpaceToScreenSpace(details.getTransform().getWorldPosition())
    expect(panelCenter.x).toBeGreaterThan(productCenter.x)
  }
}
