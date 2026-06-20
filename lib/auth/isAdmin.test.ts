import { describe, it, expect, afterEach } from "vitest";
import type { User } from "@supabase/supabase-js";
import { isAdmin, adminEmails } from "./isAdmin";

const orig = process.env.ADMIN_EMAILS;
afterEach(() => {
  process.env.ADMIN_EMAILS = orig;
});

const userWith = (email: string | undefined) => ({ email } as User);

describe("adminEmails", () => {
  it("parses, trims, lowercases, and drops blanks", () => {
    process.env.ADMIN_EMAILS = " A@x.com ,b@x.com,, ";
    expect(adminEmails()).toEqual(["a@x.com", "b@x.com"]);
  });

  it("returns [] when unset", () => {
    delete process.env.ADMIN_EMAILS;
    expect(adminEmails()).toEqual([]);
  });
});

describe("isAdmin", () => {
  it("is true for an allowlisted email (case-insensitive)", () => {
    process.env.ADMIN_EMAILS = "admin@club.com";
    expect(isAdmin(userWith("Admin@Club.com"))).toBe(true);
  });

  it("is false for a non-allowlisted email", () => {
    process.env.ADMIN_EMAILS = "admin@club.com";
    expect(isAdmin(userWith("someone@else.com"))).toBe(false);
  });

  it("fails closed for null user, missing email, or empty allowlist", () => {
    process.env.ADMIN_EMAILS = "admin@club.com";
    expect(isAdmin(null)).toBe(false);
    expect(isAdmin(undefined)).toBe(false);
    expect(isAdmin(userWith(undefined))).toBe(false);
    process.env.ADMIN_EMAILS = "";
    expect(isAdmin(userWith("admin@club.com"))).toBe(false);
  });
});
