# Join a MoveKit ID to a movement recipe

This optional example turns selected MoveKit IDs into a local [Exercise Markup Language](https://github.com/agrim/exercise-markup-language) export map. It reads the database and a pinned external crosswalk as JSON. The join runs offline with Node.js and requires no npm packages. It does not import any external code or change the database.

For example, [MoveKit 298](https://movekit.com/exercises/kettlebell-goblet-squat) uses one kettlebell. [Inspect the linked recipe](https://agrim.github.io/exercise-markup-language/?movekit=298) or [rotate the V3 human](https://agrim.github.io/3d-human-exercise-model/?movekit=298). A dumbbell goblet squat has a different ID and stays unmapped. The animation is an independent interpretation of the movement. Camera angles, timing and form cues can differ.

## Run from the database root

```sh
git clone https://github.com/agrim/exercise-markup-language.git ../eml
git -C ../eml checkout ed35202a9cdf139a16fb2859e48fd8059e772447
node --test examples/eml/export.test.mjs
node examples/eml/export.mjs ../eml > ../eml-map.json
```

The output preserves the MoveKit string ID as `exercise_id`. Use it as the input to the [optional browser exporter](https://github.com/agrim/exercise-markup-language/tree/ed35202a9cdf139a16fb2859e48fd8059e772447/integrations/web). Keep your existing fallback for IDs absent from the map. The example rejects duplicate IDs, slug changes, unexpected recipe paths and mismatched handheld weights. It does not infer a match from a similar name.

The [external crosswalk](https://github.com/agrim/exercise-markup-language/blob/ed35202a9cdf139a16fb2859e48fd8059e772447/integrations/movekit/crosswalk.json) is maintained separately. Catalog sync does not use it. Review changed mappings against the movement and equipment before updating the pinned revision.

Exercise data by [MoveKit](https://movekit.com), licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The output selects IDs and adds recipe paths. The join reads no MoveKit media. [MoveKit media terms](../../NOTICE), [example code license](../../LICENSE-CODE), [EML license](https://github.com/agrim/exercise-markup-language/blob/main/LICENSE) and [model credits](https://github.com/agrim/3d-human-exercise-model/blob/main/Revision/Sources/ExerciseDummy/Resources/ATTRIBUTION.md) apply separately.
