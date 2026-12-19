"use client";

import * as React from "react";
import { Plus, Eye, EyeOff, CheckCircle2, Pencil } from "lucide-react";
import {
  ALL_LISTINGS,
  PROPERTY_TYPE_LABELS,
  type Listing,
} from "@/data/listings";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface AdminRow extends Listing {
  sold?: boolean;
}

export function AdminPreviewTable() {
  const [rows, setRows] = React.useState<AdminRow[]>(() =>
    ALL_LISTINGS.map((l) => ({ ...l, sold: false }))
  );
  const [editing, setEditing] = React.useState<AdminRow | null>(null);
  const [adding, setAdding] = React.useState(false);

  const [formTitle, setFormTitle] = React.useState("");
  const [formLocation, setFormLocation] = React.useState("");
  const [formPrice, setFormPrice] = React.useState("");

  function toggleHidden(id: string) {
    setRows((prev) =>
      prev.map((r) => (r.id === id ? { ...r, hidden: !r.hidden } : r))
    );
  }

  function toggleSold(id: string) {
    setRows((prev) =>
      prev.map((r) => (r.id === id ? { ...r, sold: !r.sold } : r))
    );
  }

  function openEdit(row: AdminRow) {
    setEditing(row);
    setFormTitle(row.title);
    setFormLocation(row.location);
    setFormPrice(row.priceLabel);
  }

  function saveEdit(e: React.FormEvent) {
    e.preventDefault();
    if (!editing) return;
    setRows((prev) =>
      prev.map((r) =>
        r.id === editing.id
          ? {
              ...r,
              title: formTitle,
              location: formLocation,
              priceLabel: formPrice,
            }
          : r
      )
    );
    setEditing(null);
  }

  function openAdd() {
    setFormTitle("");
    setFormLocation("DHA Phase 2, Islamabad");
    setFormPrice("Price on request");
    setAdding(true);
  }

  function saveAdd(e: React.FormEvent) {
    e.preventDefault();
    if (!formTitle.trim()) return;
    const base = ALL_LISTINGS[0];
    const newRow: AdminRow = {
      ...base,
      id: `demo-${Date.now()}`,
      slug: `demo-${Date.now()}`,
      title: formTitle.trim(),
      location: formLocation.trim(),
      priceLabel: formPrice.trim(),
      purpose: "sale",
      propertyType: "plot",
      hidden: false,
      sold: false,
      postedLabel: "Posted Today",
    };
    setRows((prev) => [newRow, ...prev]);
    setAdding(false);
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-[#5A6B7D] tabular-nums">
          Total: {rows.length} · Visible:{" "}
          {rows.filter((r) => !r.hidden && !r.sold).length}
        </p>
        <Button onClick={openAdd} size="sm">
          <Plus className="h-4 w-4" />
          <span>Add Listing (Preview)</span>
        </Button>
      </div>

      <div className="overflow-x-auto rounded-xl border border-[#DCE5EE] bg-white">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-[#DCE5EE] bg-[#F3F7FB] text-xs font-semibold uppercase tracking-wider text-[#5A6B7D]">
            <tr>
              <th className="px-4 py-3">Property</th>
              <th className="px-4 py-3">Type</th>
              <th className="px-4 py-3">Price</th>
              <th className="px-4 py-3">Status</th>
              <th className="px-4 py-3 text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#DCE5EE]">
            {rows.map((row) => (
              <tr
                key={row.id}
                className={row.hidden || row.sold ? "bg-[#F3F7FB]/60 opacity-70" : ""}
              >
                <td className="px-4 py-3">
                  <p className="font-medium text-[#0B1B2B]">{row.title}</p>
                  <p className="text-xs text-[#5A6B7D]">{row.location}</p>
                </td>
                <td className="px-4 py-3 text-xs text-[#5A6B7D]">
                  {PROPERTY_TYPE_LABELS[row.propertyType]}
                </td>
                <td className="px-4 py-3 font-medium text-[#0A2540] tabular-nums">
                  {row.priceLabel}
                </td>
                <td className="px-4 py-3">
                  {row.sold ? (
                    <Badge variant="gold">Sold</Badge>
                  ) : row.hidden ? (
                    <Badge variant="outline">Hidden</Badge>
                  ) : (
                    <Badge variant="blue">Active</Badge>
                  )}
                </td>
                <td className="px-4 py-3 text-right">
                  <div className="inline-flex items-center gap-1.5">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => openEdit(row)}
                      aria-label={`Edit ${row.title}`}
                    >
                      <Pencil className="h-3.5 w-3.5" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => toggleSold(row.id)}
                    >
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      <span>{row.sold ? "Unmark" : "Sold"}</span>
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => toggleHidden(row.id)}
                    >
                      {row.hidden ? (
                        <>
                          <Eye className="h-3.5 w-3.5" />
                          <span>Show</span>
                        </>
                      ) : (
                        <>
                          <EyeOff className="h-3.5 w-3.5" />
                          <span>Hide</span>
                        </>
                      )}
                    </Button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Dialog open={Boolean(editing)} onOpenChange={(o) => !o && setEditing(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Listing (Demo Preview)</DialogTitle>
          </DialogHeader>
          <form onSubmit={saveEdit} className="space-y-4">
            <div>
              <label className="mb-1 block text-xs font-semibold">Title</label>
              <Input
                value={formTitle}
                onChange={(e) => setFormTitle(e.target.value)}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold">
                Location
              </label>
              <Input
                value={formLocation}
                onChange={(e) => setFormLocation(e.target.value)}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold">Price</label>
              <Input
                value={formPrice}
                onChange={(e) => setFormPrice(e.target.value)}
              />
            </div>
            <Button type="submit" className="w-full">
              Save Changes
            </Button>
          </form>
        </DialogContent>
      </Dialog>

      <Dialog open={adding} onOpenChange={setAdding}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Listing (Demo Preview)</DialogTitle>
          </DialogHeader>
          <form onSubmit={saveAdd} className="space-y-4">
            <div>
              <label className="mb-1 block text-xs font-semibold">Title</label>
              <Input
                placeholder="e.g. DHA Phase 5 — 1 Kanal Plot"
                value={formTitle}
                onChange={(e) => setFormTitle(e.target.value)}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold">
                Location
              </label>
              <Input
                value={formLocation}
                onChange={(e) => setFormLocation(e.target.value)}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-semibold">Price</label>
              <Input
                value={formPrice}
                onChange={(e) => setFormPrice(e.target.value)}
              />
            </div>
            <Button type="submit" className="w-full">
              Add to Preview Table
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
