// From mc-utils
import {
  Block,
  BlockComponentTickEvent,
  BlockCustomComponent,
  CustomComponentParameters,
  BlockComponentOnPlaceEvent,
  BlockPermutation,
} from "@minecraft/server";
import { object, Struct, string, record, array, union, boolean, number, optional } from "superstruct";

import { BlockBaseComponent } from "@lpsmods/mc-utils";
import { Identifier } from "@lpsmods/mc-common";

import { makeId } from "../utils";

/**
 * Options for configuring the data fixer upper.
 */
export interface BlockDataFixerUpperOptions {
  /** The identifier. */
  identifier: string;
  /** The property names. */
  property_names?: Record<string, string>;
  /** The property values. */
  property_values?: Record<string, string | number | boolean>;
  /** The drop properties. */
  drop_properties?: string[];
}

/**
 * Custom component that implements data fixer upper behavior.
 */
export class BlockDataFixerUpperComponent extends BlockBaseComponent implements BlockCustomComponent {
  /** The identifier used to register this custom component. */
  static readonly componentId = makeId("data_fixer_upper");
  /** The schema used to validate this component's parameters. */
  struct: Struct<any, any> = object({
    identifier: string(),
    property_names: optional(record(string(), string())),
    property_values: optional(record(string(), union([string(), number(), boolean()]))),
    drop_properties: optional(array(string())),
  });

  /**
   * Requires `minecraft:tick`
   */
  constructor() {
    super();
    this.onTick = this.onTick.bind(this);
    this.onPlace = this.onPlace.bind(this);
  }

  /** Fixer upper. */
  fixerUpper(block: Block, options: BlockDataFixerUpperOptions): void {
    const id = Identifier.string(options.identifier);

    // Fix for error in tick.
    if (block.typeId === id) return;

    let states: Record<string, string | number | boolean> = {};

    // Set states
    if (options.drop_properties || options.property_names || options.property_values) {
      for (const [key, value] of Object.entries(block.permutation.getAllStates())) {
        states[key] = value;
      }
    }

    // Remove states
    if (options.drop_properties) {
      for (const key of options.drop_properties) {
        if (key in states) {
          delete states[key];
        }
      }
    }

    // Map values
    if (options.property_values) {
      for (const [key, newValue] of Object.entries(options.property_values)) {
        const separator = key.indexOf("=");
        if (separator === -1) continue;
        const name = key.slice(0, separator);
        const oldValue = key.slice(separator + 1);
        if (name in states) {
          const v = states[name];
          if (String(v) === oldValue) {
            states[name] = newValue;
          }
        }
      }
    }

    // Map names
    if (options.property_names) {
      for (const [oldName, newName] of Object.entries(options.property_names)) {
        if (oldName === newName || !(oldName in states)) continue;
        states[newName] = states[oldName];
        delete states[oldName];
      }
    }

    const result = BlockPermutation.resolve(id, states);
    block.setPermutation(result);
  }

  // EVENTS

  /** Handles the tick event. */
  onTick(event: BlockComponentTickEvent, args: CustomComponentParameters): void {
    const identifier = (args.params as Partial<BlockDataFixerUpperOptions>).identifier;
    if (typeof identifier === "string" && event.block.typeId === Identifier.string(identifier)) return;

    const options = this.struct.create(args.params) as BlockDataFixerUpperOptions;
    this.fixerUpper(event.block, options);
  }

  /** Handles the place event. */
  onPlace(event: BlockComponentOnPlaceEvent, args: CustomComponentParameters): void {
    const options = this.struct.create(args.params) as BlockDataFixerUpperOptions;
    this.fixerUpper(event.block, options);
  }
}
