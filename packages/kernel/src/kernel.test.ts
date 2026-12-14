import { describe, expect, it } from "vitest";
import { Aggregate } from "./aggregate.ts";
import { Entity } from "./entity.ts";

type PointProperties = { id: string; x: number; secret: string };
type PointFormat = Omit<PointProperties, "secret">;

class Point extends Entity<PointProperties, PointFormat> {
  constructor(props: PointProperties) {
    super(props);
  }
  get id() {
    return this.props.id;
  }
  format(): PointFormat {
    const { id, x } = this.props;
    return { id, x };
  }
}

class Other extends Entity<{ id: string }> {
  constructor(props: { id: string }) {
    super(props);
  }
  get id() {
    return this.props.id;
  }
  format() {
    return { ...this.props };
  }
}

class Group extends Aggregate<{ id: string }> {
  constructor(props: { id: string }) {
    super(props);
  }
  get id() {
    return this.props.id;
  }
  format() {
    return { ...this.props };
  }
}

const point = (id: string, x = 1) => new Point({ id, x, secret: "s" });

describe("Entity", () => {
  it("shows what its format decides, and keeps the rest to itself", () => {
    expect(point("a").format()).toEqual({ id: "a", x: 1 });
    expect(point("a")).not.toHaveProperty("secret");
  });

  it("is equal to another entity of its class with the same identity, whatever its values", () => {
    expect(point("a", 1).equals(point("a", 2))).toBe(true);
    expect(point("a").equals(point("b"))).toBe(false);
  });

  it("is never equal to an entity of another class, nor to nothing", () => {
    expect(point("a").equals(new Other({ id: "a" }))).toBe(false);
    expect(point("a").equals(null)).toBe(false);
  });
});

describe("Aggregate", () => {
  it("is an entity", () => {
    const group = new Group({ id: "g" });
    expect(group).toBeInstanceOf(Entity);
    expect(group.equals(new Group({ id: "g" }))).toBe(true);
  });
});
