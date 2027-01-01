import type { TranslationMap } from "./part1";
import { translationsPart1 } from "./part1";
import { translationsPart2 } from "./part2";
import { translationsPart3 } from "./part3";
import { translationsPart4 } from "./part4";
import { translationsPart5 } from "./part5";
import { translationsPart6 } from "./part6";
import { translationsPart7 } from "./part7";

export const translations: TranslationMap = {
  ...translationsPart1,
  ...translationsPart2,
  ...translationsPart3,
  ...translationsPart4,
  ...translationsPart5,
  ...translationsPart6,
  ...translationsPart7,
};
