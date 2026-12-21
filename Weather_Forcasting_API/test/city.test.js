import test from "node:test";
import assert from "node:assert";

import { City } from "../City.js";

test("City Testing", () => {
  const city1 = new City(
    "Lahore",
    "Pakistan",
    31.558,
    74.35071,
    "Asia/Karachi",
    "Punjab",
  );
  assert.equal(city1.name, "Lahore");
  assert.equal(city1.country, "Pakistan");
  assert.equal(city1.lat, 31.558);
  assert.equal(city1.lon, 74.35071);
  assert.equal(city1.timezone, "Asia/Karachi");
  assert.equal(city1.administrative_area, "Punjab");
  assert.notEqual(city1.lat, 40);
});


test("Detect an Error",()=>{
    assert.throws(()=>{
        throw new Error("Invalid City")
    })
});