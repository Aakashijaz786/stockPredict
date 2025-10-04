import { Card } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { format } from "date-fns";
import type { CandleData } from "./CandlestickChart";
import type { ForecastData } from "./CandlestickChart";

interface DataTableProps {
  historicalData: CandleData[];
  forecastData?: ForecastData[];
  showForecast?: boolean;
}

export default function DataTable({ historicalData, forecastData, showForecast }: DataTableProps) {
  const handleExport = () => {
    console.log("Exporting data to CSV...");
  };

  return (
    <Card>
      <div className="p-4 border-b flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Data Table</h3>
          <p className="text-sm text-muted-foreground mt-1">Historical prices and forecast values</p>
        </div>
        <Button variant="outline" size="sm" onClick={handleExport} data-testid="button-export">
          <Download className="h-4 w-4 mr-2" />
          Export CSV
        </Button>
      </div>

      <div className="overflow-x-auto max-h-[400px] overflow-y-auto">
        <Table>
          <TableHeader className="sticky top-0 bg-card z-10">
            <TableRow>
              <TableHead>Timestamp</TableHead>
              <TableHead>Open</TableHead>
              <TableHead>High</TableHead>
              <TableHead>Low</TableHead>
              <TableHead>Close</TableHead>
              <TableHead>Volume</TableHead>
              {showForecast && <TableHead className="text-primary">Predicted</TableHead>}
            </TableRow>
          </TableHeader>
          <TableBody>
            {historicalData.map((data, index) => (
              <TableRow key={index} data-testid={`row-data-${index}`}>
                <TableCell className="font-mono text-xs">
                  {format(data.timestamp, "MMM dd, yyyy HH:mm")}
                </TableCell>
                <TableCell className="font-mono">${data.open.toFixed(2)}</TableCell>
                <TableCell className="font-mono">${data.high.toFixed(2)}</TableCell>
                <TableCell className="font-mono">${data.low.toFixed(2)}</TableCell>
                <TableCell className="font-mono">${data.close.toFixed(2)}</TableCell>
                <TableCell className="font-mono">{data.volume?.toLocaleString()}</TableCell>
                {showForecast && <TableCell>-</TableCell>}
              </TableRow>
            ))}
            {showForecast &&
              forecastData?.map((data, index) => (
                <TableRow key={`forecast-${index}`} className="bg-primary/5">
                  <TableCell className="font-mono text-xs">
                    {format(data.timestamp, "MMM dd, yyyy HH:mm")}
                  </TableCell>
                  <TableCell colSpan={5} className="text-muted-foreground text-center">
                    Forecast
                  </TableCell>
                  <TableCell className="font-mono text-primary font-semibold">
                    ${data.predicted.toFixed(2)}
                  </TableCell>
                </TableRow>
              ))}
          </TableBody>
        </Table>
      </div>
    </Card>
  );
}
