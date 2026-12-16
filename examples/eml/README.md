# Join a MoveKit ID to a movement recipe

This optional example turns all 697 MoveKit IDs from the current snapshot into a local [Exercise Markup Language (EML)](https://github.com/agrim/exercise-markup-language) export map. It reads the database and a pinned external crosswalk as JSON. The join runs offline with Node.js and requires no npm packages. It does not import any external code or change the database.

For example, [MoveKit 298](https://movekit.com/exercises/kettlebell-goblet-squat) uses one kettlebell. [Inspect the EML recipe](https://agrim.github.io/exercise-markup-language/?movekit=298) or rotate the [Interactive 3D Human Exercise Model](https://agrim.github.io/3d-human-exercise-model/?movekit=298). The [dumbbell version](https://agrim.github.io/exercise-markup-language/?movekit=106) has its own source document and prop. The animation is an independent interpretation of the movement. Camera angles, timing and form cues can differ.

The details dialog offers two external links for each covered ID. The viewers check the ID and slug together. They use the same EML source and interactive WebGL 2 figure. No external resources from these projects load until a visitor follows a link. The links are independent of MoveKit’s licensed previews.

## Run from the database root

```sh
git clone https://github.com/agrim/exercise-markup-language.git ../eml
git -C ../eml checkout 9e8c38e2f199d608899afa4821215992381d3420
node --test examples/eml/export.test.mjs
node examples/eml/export.mjs ../eml > ../eml-map.json
```

The output preserves the MoveKit string ID as `exercise_id`. Use it as the input to the [optional browser exporter](https://github.com/agrim/exercise-markup-language/tree/9e8c38e2f199d608899afa4821215992381d3420/integrations/web). Keep your existing fallback for IDs absent from the map. The example rejects duplicate IDs, slug changes, unexpected recipe paths and mismatched handheld weights. It does not infer a match from a similar name.

The [external crosswalk](https://github.com/agrim/exercise-markup-language/blob/9e8c38e2f199d608899afa4821215992381d3420/integrations/movekit/crosswalk.json) is maintained separately. Catalog sync does not use it. Review changed mappings against the movement and equipment before updating the pinned revision.

## Additional movements

For catalog review, the external library also includes 11 core movements without a MoveKit match and [eight additional variants](https://github.com/agrim/exercise-markup-language/tree/9e8c38e2f199d608899afa4821215992381d3420/integrations/studio). Run `node examples/eml/candidates.mjs ../eml` to inspect these separately. This report lists unlinked recipes for review. It assigns no MoveKit IDs and makes no claim of anatomical uniqueness.

Exercise data by [MoveKit](https://movekit.com), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The output selects IDs and adds recipe paths. The join reads no MoveKit media. [MoveKit media terms](../../NOTICE), [example code license](../../LICENSE-CODE), [EML license](https://github.com/agrim/exercise-markup-language/blob/main/LICENSE) and [Interactive 3D Human Exercise Model credits](https://github.com/agrim/3d-human-exercise-model/blob/main/Revision/Sources/ExerciseDummy/Resources/ATTRIBUTION.md) apply separately.
