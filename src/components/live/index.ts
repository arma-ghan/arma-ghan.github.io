import type { ComponentType } from "react";
import type { ProjectSlug } from "@/lib/data";
import { Bell } from "./Bell";
import { Bid } from "./Bid";
import { Stitch } from "./Stitch";
import { TagPurchase } from "./TagPurchase";
import { Table } from "./Table";

/** One hands-on piece per project, built from that project's own idea. */
export const live: Record<ProjectSlug, ComponentType> = {
  furugiya: Bid,
  reflect: TagPurchase,
  cridget: Stitch,
  mesut: Bell,
  "ergoflow-station": Table,
};
