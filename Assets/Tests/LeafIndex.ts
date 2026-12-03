import {scenariosIndex} from "Leaf.lspkg/Scenarios/decorator/ScenarioIndexDecorator"
import {ScenarioMetadata} from "Leaf.lspkg/Scenarios/scenario/ScenarioMetadata"
import {ClearLabelLookAwayScenario} from "./ClearLabelLookAwayScenario"
import {ClearLabelReadScenario} from "./ClearLabelReadScenario"
import {ClearLabelStartupScenario} from "./ClearLabelStartupScenario"

@component
export class LeafIndex extends BaseScriptComponent {
  @scenariosIndex
  static scenariosIndex: ScenarioMetadata[] = [
    {id: "clearlabel-startup", typename: ClearLabelStartupScenario.getTypeName() as ScenarioMetadata["typename"]},
    {id: "clearlabel-read", typename: ClearLabelReadScenario.getTypeName() as ScenarioMetadata["typename"]},
    {id: "clearlabel-look-away", typename: ClearLabelLookAwayScenario.getTypeName() as ScenarioMetadata["typename"]},
  ]
}
