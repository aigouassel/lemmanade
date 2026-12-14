import { Entity } from "./entity.ts";

/**
 * The root entity of a consistency boundary: what it holds is loaded, changed and stored as
 * one unit (one repository method, one transaction). Everything outside goes through the root,
 * which decides what is allowed; the rules of the group live on it.
 */
export abstract class Aggregate<T, F = T> extends Entity<T, F> {}
