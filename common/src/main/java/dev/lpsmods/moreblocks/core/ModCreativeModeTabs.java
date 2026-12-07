package dev.lpsmods.moreblocks.core;

import com.mrcrayfish.framework.api.registry.RegistryContainer;
import com.mrcrayfish.framework.api.registry.RegistryEntry;
import dev.lpsmods.moreblocks.Constants;
import net.minecraft.network.chat.Component;
import net.minecraft.world.item.CreativeModeTab;
import net.minecraft.world.item.ItemStack;
import net.minecraft.world.item.Items;

@RegistryContainer
public class ModCreativeModeTabs {
    public static final RegistryEntry<CreativeModeTab> MAIN;

    static {
        MAIN = RegistryEntry.creativeModeTab(ModUtils.id("main"), builder -> {
            builder.icon(() -> new ItemStack(Items.STONE));
            builder.title(Component.translatable("itemGroup."+ Constants.MOD_ID));
            builder.displayItems((params, output) -> {
                output.accept(Items.STONE);
            });
        });
    }
}
