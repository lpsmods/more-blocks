package dev.lpsmods.moreblocks;

import dev.lpsmods.moreblocks.datafixer.FabricLegacyIds;
import net.fabricmc.api.ModInitializer;

public class MoreBlocks implements ModInitializer {
    
    @Override
    public void onInitialize() {
        Bootstrap.init();
        FabricLegacyIds.registerLegacyAliases();
    }
}
