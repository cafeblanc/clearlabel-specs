import {findInteractableByName} from "Leaf.lspkg/Interactors/InteractableUtils"
import {DefaultLeafInteractor} from "Leaf.lspkg/Interactors/interactor/DefaultLeafInteractor"
import {findInScene, findSceneObjectByName, sleep} from "Leaf.lspkg/Utils/common/Utils"

function requireObject(name: string, parent?: SceneObject): SceneObject {
  const object = findSceneObjectByName(name, parent)
  if (!object) {
    throw new Error(`ClearLabel scene object "${name}" is missing`)
  }
  return object
}

export function sceneObjects() {
  const root = requireObject("ClearLabel")
  return {
    product: requireObject("Product", root),
    outline: requireObject("ProductOutline", root),
    read: requireObject("ReadControl", root),
    details: requireObject("DetailPanel", root),
  }
}

export function visibleText(root: SceneObject): string {
  return findInScene((object) => {
    const text = object.getComponent("Component.Text")
    return text && text.enabled && object.isEnabledInHierarchy ? text.text : undefined
  }, root).join(" ").replace(/\s+/g, " ").trim()
}

export function readButton(root: SceneObject) {
  const button = findInteractableByName("ReadButton", root, true)
  if (!button) {
    throw new Error("Enabled UIKit ReadButton was not found under ReadControl")
  }
  return button
}

export async function pressRead(root: SceneObject): Promise<void> {
  await new DefaultLeafInteractor().trigger(readButton(root))
  await sleep(350)
}
