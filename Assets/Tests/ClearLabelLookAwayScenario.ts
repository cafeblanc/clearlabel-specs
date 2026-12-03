import WorldCameraFinderProvider from "InteractionKit.lspkg/Providers/CameraProvider/WorldCameraFinderProvider"
import {pressRead, sceneObjects} from "./ClearLabelScenarios"
import {Scenario} from "Leaf.lspkg/Scenarios/scenario/Scenario"
import {expect} from "Leaf.lspkg/Utils/common/Expect"
import {nextFrame, sleep} from "Leaf.lspkg/Utils/common/Utils"

@component
export class ClearLabelLookAwayScenario extends Scenario {
  async run(): Promise<void> {
    await sleep(1200)
    const {product, outline, read, details} = sceneObjects()
    await pressRead(read)
    expect(outline.isEnabledInHierarchy).toBe(true)
    expect(details.isEnabledInHierarchy).toBe(true)

    const camera = WorldCameraFinderProvider.getInstance().getComponent().getTransform()
    const productTransform = product.getTransform()
    const originalProductPosition = productTransform.getWorldPosition()
    const originalRotation = camera.getWorldRotation()
    const turnedRotation = quat.angleAxis(22 * MathUtils.DegToRad, vec3.up()).multiply(originalRotation)
    try {
      camera.setWorldRotation(turnedRotation)
      await nextFrame()
      // Apply again in case preview tracking updates the camera between frames.
      camera.setWorldRotation(turnedRotation)
      await nextFrame()
      if (quat.angleBetween(camera.getWorldRotation(), turnedRotation) > 0.05) {
        // A camera controlled by native preview tracking may reject scripted yaw.
        // Translate the target to give the gaze test an equivalent angular offset.
        print("[ClearLabel LEAF] Preview controls camera yaw; using a relative target offset.")
        camera.setWorldRotation(originalRotation)
        const sideways = originalRotation.multiplyVec3(vec3.right()).uniformScale(65)
        productTransform.setWorldPosition(originalProductPosition.add(sideways))
      }
      await nextFrame()
      expect(outline.isEnabledInHierarchy).toBe(false)
      expect(details.isEnabledInHierarchy).toBe(false)
    } finally {
      camera.setWorldRotation(originalRotation)
      productTransform.setWorldPosition(originalProductPosition)
    }

    await nextFrame()
    await nextFrame()
    expect(outline.isEnabledInHierarchy).toBe(true)
    expect(details.isEnabledInHierarchy).toBe(false)
  }
}
