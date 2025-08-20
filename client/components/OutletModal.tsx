import { Search, Building2, Store, Bot } from "lucide-react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";

interface OutletModalProps {
    open: boolean;
    onClose: () => void;
}

const outlets = [
    { name: "Savory Bites Bistro", selected: false, hq: true },
    { name: "Flavor Haven Café", selected: true, hq: false },
    { name: "Gourmet Bliss Bistro", selected: false, hq: false },
    { name: "Savory Delights Diner", selected: false, hq: false },
    { name: "Taste Buds Tavern", selected: false, hq: false },
    { name: "Delicious Nibbles Bistro", selected: false, hq: true },
    { name: "Taste Oasis Café", selected: false, hq: false },
    { name: "Epicurean Escape Bistro", selected: false, hq: false },
    { name: "Delectable Eats Eatery", selected: false, hq: false },
    { name: "Culinary Corner Pub", selected: false, hq: false },
    { name: "Savory Haven Diner", selected: false, hq: false },
    { name: "Flavor Fiesta Grill", selected: false, hq: false },
];

export default function OutletModal({ open, onClose }: OutletModalProps) {
    return (
        <Dialog open={open} onOpenChange={onClose}>
            <DialogContent className="w-[580px] max-w-[580px] h-[600px] p-0 overflow-hidden rounded-xl">
                {/* Header */}
                <DialogHeader className="bg-green-50 px-6 py-3 border-b">
                    <DialogTitle className="text-base font-medium text-gray-800">
                        Select HQ or Outlet
                    </DialogTitle>
                </DialogHeader>

                <div className="p-3 space-y-5 h-[calc(100%-56px)]">
                    {/* Search */}
                    <div className="relative">
                        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
                        <Input
                            placeholder="Search"
                            className="pl-9 pr-3 py-2 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-0 focus:ring-offset-0             focus-visible:outline-none focus-visible:ring-0 focus-visible:ring-offset-0"
                        />
                    </div>

                    {/* Outlet List */}
                    <div className="max-h-[480px] pb-6 overflow-y-auto custom-scrollbar">
                        {outlets.map((outlet, index) => (
                            <div
                                key={index}
                                className={`flex items-center  px-4 py-3 cursor-pointer transition-colors ${outlet.selected
                                    ? "bg-[#F1FBF5] border border-[#BEE3CD] rounded-lg"
                                    : "hover:bg-gray-50"
                                    }`}
                            >
                                <div className="flex items-center gap-3">
                                    {outlet.hq ? (
                                        <Building2 className="w-4 h-4 text-gray-500" />
                                    ) : (
                                        <Store className="w-4 h-4 ml-6 text-gray-500" />
                                    )}
                                    <span className="text-sm text-gray-800">{outlet.name}</span>
                                </div>

                                {outlet.selected && (
                                    <Badge className="bg-primary ml-3 text-white text-sm px-2 py-1 rounded-lg font-semibold">
                                        <Bot className="w-4 h-4" />
                                    </Badge>
                                )}
                            </div>
                        ))}
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    );
}
