import { PageHeader } from "@/components/PageHeader";
import { Button } from "@/components/ui/button";
import { DataTable, DataTableColumn } from "@/components/DataTable";
import { StatusBadge } from "@/components/StatusBadge";
import { Upload } from "lucide-react";

interface ImportJob {
  file: string;
  status: "completed" | "processing" | "failed";
  records: number;
  created: string;
}

const mockData: ImportJob[] = [
  { file: "spring_catalog.csv", status: "completed", records: 245, created: "15 min ago" },
  { file: "winter_collection.xlsx", status: "processing", records: 0, created: "30 min ago" },
  { file: "legacy_products.csv", status: "failed", records: 0, created: "2 hours ago" },
  { file: "accessories_q1.csv", status: "completed", records: 89, created: "1 day ago" },
  { file: "footwear_update.csv", status: "completed", records: 156, created: "3 days ago" },
];

const columns: DataTableColumn<ImportJob>[] = [
  { key: "file", header: "File", render: (r) => <span className="font-medium text-mono">{r.file}</span> },
  {
    key: "status",
    header: "Status",
    render: (r) => (
      <StatusBadge variant={r.status === "completed" ? "success" : r.status === "processing" ? "warning" : "danger"}>
        {r.status}
      </StatusBadge>
    ),
  },
  { key: "records", header: "Records" },
  { key: "created", header: "Created" },
];

export default function ImportsPage() {
  return (
    <div className="max-w-6xl animate-fade-in">
      <PageHeader title="Imports" description="Import product data from files.">
        <Button><Upload className="h-4 w-4 mr-2" /> New Import</Button>
      </PageHeader>
      <DataTable columns={columns} data={mockData} emptyTitle="No imports" emptyDescription="Start by importing a CSV or Excel file." />
    </div>
  );
}
