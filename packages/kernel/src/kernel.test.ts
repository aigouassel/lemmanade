import { describe, expect, it } from "vitest";
import { Aggregate } from "./aggregate.ts";
import { Entity } from "./entity.ts";
import { ValueObject } from "./value-object.ts";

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

type MoneyProperties = { amount: number; at: Date; tags: string[] };

class Money extends ValueObject<MoneyProperties, string> {
  constructor(props: MoneyProperties) {
    super(props);
  }
  format() {
    return `${this.props.amount}`;
  }
}

class Other2 extends ValueObject<MoneyProperties, string> {
  constructor(props: MoneyProperties) {
    super(props);
  }
  format() {
    return "";
  }
}

const money = (amount: number, at = 0, tags: string[] = ["a"]) => new Money({ amount, at: new Date(at), tags });

describe("ValueObject", () => {
  it("is equal to another value of its class with the same properties, compared by value", () => {
    expect(money(1).equals(money(1))).toBe(true);
    expect(money(1).equals(money(2))).toBe(false);
    expect(money(1, 0).equals(money(1, 5))).toBe(false);
    expect(money(1, 0, ["a", "b"]).equals(money(1, 0, ["a", "b"]))).toBe(true);
    expect(money(1, 0, ["a"]).equals(money(1, 0, ["b"]))).toBe(false);
  });

  it("is never equal to a value of another class, nor to nothing", () => {
    expect(money(1).equals(new Other2({ amount: 1, at: new Date(0), tags: ["a"] }))).toBe(false);
    expect(money(1).equals(undefined)).toBe(false);
  });

  it("shows what its format decides", () => {
    expect(money(3).format()).toBe("3");
  });

  it("does not show its properties when serialised or logged", () => {
    expect(JSON.stringify(money(1))).toBe("{}");
    expect(Object.keys(money(1))).toEqual([]);
  });

  it("does not change: its properties are frozen", () => {
    const value = money(1) as unknown as { props: { amount: number } };
    expect(() => {
      value.props.amount = 2;
    }).toThrow();
  });
});
