package dev.lpsmods.moreblocks.core;

import com.mrcrayfish.framework.api.registry.RegistryContainer;
import com.mrcrayfish.framework.api.registry.RegistryEntry;
import net.minecraft.world.item.Item;

@RegistryContainer
public class ModItems {
    private static RegistryEntry<Item> createItem(String name) {
        return RegistryEntry.item(ModUtils.id(name), () -> new Item(new Item.Properties()));
    }

    static {}
}
