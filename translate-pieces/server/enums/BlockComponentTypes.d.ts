/**
 * The types of block components that are accessible via
 * function Block.getComponent.
 */
export enum BlockComponentTypes {
    ClimbableProperties = 'minecraft:climbable',
    DynamicProperties = 'minecraft:dynamic_properties',
    EntityStorage = 'minecraft:entity_storage',
    Flammable = 'minecraft:flammable',
    FluidContainer = 'minecraft:fluid_container',
    Instrument = 'minecraft:instrument_sound',
    /**
     * @remarks
     * Represents the inventory of a block in the world. Used with
     * blocks like chests.
     *
     */
    Inventory = 'minecraft:inventory',
    /**
     * @remarks
     * Represents an item frame block and provides access to the
     * item displayed in the frame.
     *
     */
    ItemFrame = 'minecraft:item_frame',
    /**
     * @remarks
     * Represents the color of a block when displayed on a map.
     *
     */
    MapColor = 'minecraft:map_color',
    /**
     * @remarks
     * Represents a block that can move (such as a piston).
     *
     */
    Movable = 'minecraft:movable',
    /**
     * @remarks
     * When present, this block has piston-like behavior. Contains
     * additional properties for discovering block piston state.
     *
     */
    Piston = 'minecraft:piston',
    /**
     * @remarks
     * Represents a how a block interacts with precipitation (such
     * as rain or snow).
     *
     */
    PrecipitationInteractions = 'minecraft:precipitation_interactions',
    RecipeCrafting = 'minecraft:recipe_crafting',
    RecipeProcessing = 'minecraft:recipe_processing',
    /**
     * @remarks
     * Represents a block that can play a record.
     *
     */
    RecordPlayer = 'minecraft:record_player',
    /**
     * @remarks
     * Represents a block that can output a redstone signal.
     *
     */
    RedstoneProducer = 'minecraft:redstone_producer',
    /**
     * @remarks
     * Represents a block that can display text on it.
     *
     */
    Sign = 'minecraft:sign',
    VibrationProperties = 'minecraft:vibration_properties',
}
