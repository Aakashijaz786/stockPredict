import { useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Command, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";

export interface Instrument {
  symbol: string;
  name: string;
  type: "stock" | "crypto" | "forex";
  currentPrice?: number;
  change?: number;
  changePercent?: number;
}

interface InstrumentSearchProps {
  instruments: Instrument[];
  onSelect: (instrument: Instrument) => void;
  selectedInstrument?: Instrument;
}

export default function InstrumentSearch({ instruments, onSelect, selectedInstrument }: InstrumentSearchProps) {
  const [open, setOpen] = useState(false);

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <Button
          variant="outline"
          role="combobox"
          aria-expanded={open}
          className="w-full justify-between font-mono"
          data-testid="button-instrument-search"
        >
          {selectedInstrument ? selectedInstrument.symbol : "Search instruments..."}
          <Search className="ml-2 h-4 w-4 shrink-0 opacity-50" />
        </Button>
      </PopoverTrigger>
      <PopoverContent className="w-[400px] p-0">
        <Command>
          <CommandInput placeholder="Search stocks, crypto, forex..." data-testid="input-search" />
          <CommandList>
            <CommandEmpty>No instruments found.</CommandEmpty>
            <CommandGroup heading="Stocks">
              {instruments
                .filter((i) => i.type === "stock")
                .map((instrument) => (
                  <CommandItem
                    key={instrument.symbol}
                    value={instrument.symbol}
                    onSelect={() => {
                      onSelect(instrument);
                      setOpen(false);
                    }}
                    data-testid={`item-instrument-${instrument.symbol}`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <div className="flex flex-col">
                        <span className="font-mono font-semibold">{instrument.symbol}</span>
                        <span className="text-xs text-muted-foreground">{instrument.name}</span>
                      </div>
                      {instrument.currentPrice && (
                        <div className="flex flex-col items-end">
                          <span className="font-mono">${instrument.currentPrice.toFixed(2)}</span>
                          {instrument.changePercent !== undefined && (
                            <span
                              className={`text-xs font-medium ${
                                instrument.changePercent >= 0 ? "text-bullish" : "text-bearish"
                              }`}
                            >
                              {instrument.changePercent >= 0 ? "+" : ""}
                              {instrument.changePercent.toFixed(2)}%
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </CommandItem>
                ))}
            </CommandGroup>
            <CommandGroup heading="Crypto">
              {instruments
                .filter((i) => i.type === "crypto")
                .map((instrument) => (
                  <CommandItem
                    key={instrument.symbol}
                    value={instrument.symbol}
                    onSelect={() => {
                      onSelect(instrument);
                      setOpen(false);
                    }}
                    data-testid={`item-instrument-${instrument.symbol}`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <div className="flex flex-col">
                        <span className="font-mono font-semibold">{instrument.symbol}</span>
                        <span className="text-xs text-muted-foreground">{instrument.name}</span>
                      </div>
                      {instrument.currentPrice && (
                        <div className="flex flex-col items-end">
                          <span className="font-mono">${instrument.currentPrice.toFixed(2)}</span>
                          {instrument.changePercent !== undefined && (
                            <span
                              className={`text-xs font-medium ${
                                instrument.changePercent >= 0 ? "text-bullish" : "text-bearish"
                              }`}
                            >
                              {instrument.changePercent >= 0 ? "+" : ""}
                              {instrument.changePercent.toFixed(2)}%
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </CommandItem>
                ))}
            </CommandGroup>
            <CommandGroup heading="ForEx">
              {instruments
                .filter((i) => i.type === "forex")
                .map((instrument) => (
                  <CommandItem
                    key={instrument.symbol}
                    value={instrument.symbol}
                    onSelect={() => {
                      onSelect(instrument);
                      setOpen(false);
                    }}
                    data-testid={`item-instrument-${instrument.symbol}`}
                  >
                    <div className="flex items-center justify-between w-full">
                      <div className="flex flex-col">
                        <span className="font-mono font-semibold">{instrument.symbol}</span>
                        <span className="text-xs text-muted-foreground">{instrument.name}</span>
                      </div>
                      {instrument.currentPrice && (
                        <div className="flex flex-col items-end">
                          <span className="font-mono">{instrument.currentPrice.toFixed(4)}</span>
                          {instrument.changePercent !== undefined && (
                            <span
                              className={`text-xs font-medium ${
                                instrument.changePercent >= 0 ? "text-bullish" : "text-bearish"
                              }`}
                            >
                              {instrument.changePercent >= 0 ? "+" : ""}
                              {instrument.changePercent.toFixed(2)}%
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </CommandItem>
                ))}
            </CommandGroup>
          </CommandList>
        </Command>
      </PopoverContent>
    </Popover>
  );
}
