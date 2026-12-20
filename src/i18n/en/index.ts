import api from "./api";
import common from "./common";
import map from "./map";
import mobile from "./mobile";
import options from "./options";
import questions from "./questions";
import schema from "./schema";
import tutorial from "./tutorial";
import zone from "./zone";

/**
 * English is the reference: its shape defines `Messages`, and every other
 * language must provide the same keys. Texts with values are functions.
 */
export const en = {
    common,
    schema,
    options,
    tutorial,
    zone,
    questions,
    map,
    api,
    mobile,
};

export type Messages = typeof en;
