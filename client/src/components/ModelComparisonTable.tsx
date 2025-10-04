import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { ArrowUpDown, ChevronUp, ChevronDown } from "lucide-react";
import { useState } from "react";

export interface ModelComparison {
  model: string;
  rmse: number;
  mae: number;
  mape: number;
  trainingTime: number;
  active?: boolean;
}

interface ModelComparisonTableProps {
  models: ModelComparison[];
  onModelSelect?: (model: string) => void;
}

type SortKey = "model" | "rmse" | "mae" | "mape" | "trainingTime";
type SortDirection = "asc" | "desc";

export default function ModelComparisonTable({ models, onModelSelect }: ModelComparisonTableProps) {
  const [sortKey, setSortKey] = useState<SortKey>("rmse");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");

  const handleSort = (key: SortKey) => {
    if (sortKey === key) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setSortDirection("asc");
    }
  };

  const sortedModels = [...models].sort((a, b) => {
    const aVal = a[sortKey];
    const bVal = b[sortKey];
    const modifier = sortDirection === "asc" ? 1 : -1;

    if (typeof aVal === "string" && typeof bVal === "string") {
      return aVal.localeCompare(bVal) * modifier;
    }
    return ((aVal as number) - (bVal as number)) * modifier;
  });

  const SortIcon = ({ column }: { column: SortKey }) => {
    if (sortKey !== column) return <ArrowUpDown className="h-4 w-4" />;
    return sortDirection === "asc" ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />;
  };

  return (
    <Card>
      <div className="p-4 border-b">
        <h3 className="text-lg font-semibold">Model Comparison</h3>
        <p className="text-sm text-muted-foreground mt-1">Compare performance across different forecasting models</p>
      </div>

      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="cursor-pointer hover-elevate" onClick={() => handleSort("model")}>
              <div className="flex items-center gap-2">
                Model <SortIcon column="model" />
              </div>
            </TableHead>
            <TableHead className="cursor-pointer hover-elevate" onClick={() => handleSort("rmse")}>
              <div className="flex items-center gap-2">
                RMSE <SortIcon column="rmse" />
              </div>
            </TableHead>
            <TableHead className="cursor-pointer hover-elevate" onClick={() => handleSort("mae")}>
              <div className="flex items-center gap-2">
                MAE <SortIcon column="mae" />
              </div>
            </TableHead>
            <TableHead className="cursor-pointer hover-elevate" onClick={() => handleSort("mape")}>
              <div className="flex items-center gap-2">
                MAPE <SortIcon column="mape" />
              </div>
            </TableHead>
            <TableHead className="cursor-pointer hover-elevate" onClick={() => handleSort("trainingTime")}>
              <div className="flex items-center gap-2">
                Training Time <SortIcon column="trainingTime" />
              </div>
            </TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sortedModels.map((model) => (
            <TableRow
              key={model.model}
              className={`cursor-pointer hover-elevate ${model.active ? "bg-accent/50" : ""}`}
              onClick={() => onModelSelect?.(model.model)}
              data-testid={`row-model-${model.model}`}
            >
              <TableCell className="font-medium font-mono uppercase">{model.model}</TableCell>
              <TableCell className="font-mono">{model.rmse.toFixed(4)}</TableCell>
              <TableCell className="font-mono">{model.mae.toFixed(4)}</TableCell>
              <TableCell className="font-mono">{model.mape.toFixed(2)}%</TableCell>
              <TableCell className="font-mono">{(model.trainingTime / 1000).toFixed(1)}s</TableCell>
              <TableCell>
                {model.active ? (
                  <Badge variant="default" data-testid={`badge-active-${model.model}`}>
                    Active
                  </Badge>
                ) : (
                  <Badge variant="secondary">Inactive</Badge>
                )}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </Card>
  );
}
