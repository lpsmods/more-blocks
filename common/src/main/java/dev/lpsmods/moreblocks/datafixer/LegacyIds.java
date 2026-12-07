package dev.lpsmods.moreblocks.datafixer;

import dev.lpsmods.moreblocks.Constants;
import net.minecraft.resources.ResourceLocation;

import java.util.List;
import java.util.stream.Stream;

public class LegacyIds {
    public static final List<String> BLOCKS = List.of(
    );
    private static final List<String> STANDALONE_ITEMS = List.of();
    public static final List<String> ITEMS = Stream.concat(BLOCKS.stream(), STANDALONE_ITEMS.stream()).toList();

    public static ResourceLocation oldId(String path) {
        return ResourceLocation.fromNamespaceAndPath("moreblocks", path);
    }

    public static ResourceLocation newId(String path) {
        return ResourceLocation.fromNamespaceAndPath(Constants.MOD_ID, path);
    }

    private LegacyIds() {}
}
