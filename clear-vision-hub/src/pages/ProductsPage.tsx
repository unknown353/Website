import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { Filter, SlidersHorizontal, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Layout } from "@/components/layout/Layout";
import { ProductGrid } from "@/components/products/ProductGrid";
import { products, Product } from "@/data/products";

const categories = [
  { value: "all", label: "All Products" },
  { value: "eyeglasses", label: "Eyeglasses" },
  { value: "sunglasses", label: "Sunglasses" },
  { value: "contact-lenses", label: "Contact Lenses" },
];

const frameTypes = ["full-rim", "half-rim", "rimless"];
const genders = ["men", "women", "unisex"];

const sortOptions = [
  { value: "newest", label: "Newest" },
  { value: "price-low", label: "Price: Low to High" },
  { value: "price-high", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];

export default function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Get filter values from URL
  const category = searchParams.get("category") || "all";
  const search = searchParams.get("search") || "";
  const sort = searchParams.get("sort") || "newest";
  const minPrice = Number(searchParams.get("minPrice")) || 0;
  const maxPrice = Number(searchParams.get("maxPrice")) || 500;
  const selectedFrameTypes = searchParams.get("frameType")?.split(",").filter(Boolean) || [];
  const selectedGenders = searchParams.get("gender")?.split(",").filter(Boolean) || [];
  const showNew = searchParams.get("new") === "true";
  const showBestSeller = searchParams.get("bestseller") === "true";

  // Local state for filter UI
  const [priceRange, setPriceRange] = useState([minPrice, maxPrice]);
  const [tempFrameTypes, setTempFrameTypes] = useState(selectedFrameTypes);
  const [tempGenders, setTempGenders] = useState(selectedGenders);

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let result = [...products];

    // Category filter
    if (category !== "all") {
      result = result.filter((p) => p.category === category);
    }

    // Search filter
    if (search) {
      const searchLower = search.toLowerCase();
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(searchLower) ||
          p.brand.toLowerCase().includes(searchLower) ||
          p.description.toLowerCase().includes(searchLower)
      );
    }

    // Price filter
    result = result.filter((p) => p.price >= minPrice && p.price <= maxPrice);

    // Frame type filter
    if (selectedFrameTypes.length > 0) {
      result = result.filter((p) => p.frameType && selectedFrameTypes.includes(p.frameType));
    }

    // Gender filter
    if (selectedGenders.length > 0) {
      result = result.filter((p) => selectedGenders.includes(p.gender));
    }

    // New arrivals filter
    if (showNew) {
      result = result.filter((p) => p.isNew);
    }

    // Best seller filter
    if (showBestSeller) {
      result = result.filter((p) => p.isBestSeller);
    }

    // Sort
    switch (sort) {
      case "price-low":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-high":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "newest":
      default:
        result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
    }

    return result;
  }, [category, search, sort, minPrice, maxPrice, selectedFrameTypes, selectedGenders, showNew, showBestSeller]);

  const updateFilter = (key: string, value: string | null) => {
    const newParams = new URLSearchParams(searchParams);
    if (value) {
      newParams.set(key, value);
    } else {
      newParams.delete(key);
    }
    setSearchParams(newParams);
  };

  const applyFilters = () => {
    const newParams = new URLSearchParams(searchParams);
    newParams.set("minPrice", priceRange[0].toString());
    newParams.set("maxPrice", priceRange[1].toString());
    
    if (tempFrameTypes.length > 0) {
      newParams.set("frameType", tempFrameTypes.join(","));
    } else {
      newParams.delete("frameType");
    }
    
    if (tempGenders.length > 0) {
      newParams.set("gender", tempGenders.join(","));
    } else {
      newParams.delete("gender");
    }
    
    setSearchParams(newParams);
    setIsFilterOpen(false);
  };

  const clearAllFilters = () => {
    setSearchParams({});
    setPriceRange([0, 500]);
    setTempFrameTypes([]);
    setTempGenders([]);
  };

  const activeFilterCount =
    (minPrice > 0 ? 1 : 0) +
    (maxPrice < 500 ? 1 : 0) +
    selectedFrameTypes.length +
    selectedGenders.length +
    (showNew ? 1 : 0) +
    (showBestSeller ? 1 : 0);

  const FilterContent = () => (
    <div className="space-y-6">
      {/* Price Range */}
      <div>
        <h4 className="font-medium mb-4">Price Range</h4>
        <Slider
          value={priceRange}
          onValueChange={setPriceRange}
          min={0}
          max={500}
          step={10}
          className="mb-2"
        />
        <div className="flex justify-between text-sm text-muted-foreground">
          <span>${priceRange[0]}</span>
          <span>${priceRange[1]}</span>
        </div>
      </div>

      {/* Frame Type */}
      {category !== "contact-lenses" && (
        <div>
          <h4 className="font-medium mb-4">Frame Type</h4>
          <div className="space-y-2">
            {frameTypes.map((type) => (
              <label key={type} className="flex items-center gap-2 cursor-pointer">
                <Checkbox
                  checked={tempFrameTypes.includes(type)}
                  onCheckedChange={(checked) => {
                    if (checked) {
                      setTempFrameTypes([...tempFrameTypes, type]);
                    } else {
                      setTempFrameTypes(tempFrameTypes.filter((t) => t !== type));
                    }
                  }}
                />
                <span className="capitalize">{type.replace("-", " ")}</span>
              </label>
            ))}
          </div>
        </div>
      )}

      {/* Gender */}
      <div>
        <h4 className="font-medium mb-4">Gender</h4>
        <div className="space-y-2">
          {genders.map((gender) => (
            <label key={gender} className="flex items-center gap-2 cursor-pointer">
              <Checkbox
                checked={tempGenders.includes(gender)}
                onCheckedChange={(checked) => {
                  if (checked) {
                    setTempGenders([...tempGenders, gender]);
                  } else {
                    setTempGenders(tempGenders.filter((g) => g !== gender));
                  }
                }}
              />
              <span className="capitalize">{gender}</span>
            </label>
          ))}
        </div>
      </div>

      <Button onClick={applyFilters} className="w-full">
        Apply Filters
      </Button>
    </div>
  );

  return (
    <Layout>
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">
            {search ? `Search: "${search}"` : categories.find((c) => c.value === category)?.label || "All Products"}
          </h1>
          <p className="text-muted-foreground">
            {filteredProducts.length} products found
          </p>
        </div>

        {/* Category Tabs */}
        <Tabs value={category} className="mb-6">
          <TabsList className="w-full justify-start overflow-x-auto">
            {categories.map((cat) => (
              <TabsTrigger
                key={cat.value}
                value={cat.value}
                onClick={() => updateFilter("category", cat.value === "all" ? null : cat.value)}
              >
                {cat.label}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        {/* Filters Bar */}
        <div className="flex flex-wrap items-center gap-4 mb-6">
          {/* Mobile Filter Button */}
          <Sheet open={isFilterOpen} onOpenChange={setIsFilterOpen}>
            <SheetTrigger asChild>
              <Button variant="outline" className="lg:hidden gap-2">
                <Filter className="h-4 w-4" />
                Filters
                {activeFilterCount > 0 && (
                  <Badge variant="secondary" className="ml-1">
                    {activeFilterCount}
                  </Badge>
                )}
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-80">
              <SheetHeader>
                <SheetTitle>Filters</SheetTitle>
              </SheetHeader>
              <div className="mt-6">
                <FilterContent />
              </div>
            </SheetContent>
          </Sheet>

          {/* Sort Dropdown */}
          <Select value={sort} onValueChange={(value) => updateFilter("sort", value)}>
            <SelectTrigger className="w-48">
              <SlidersHorizontal className="h-4 w-4 mr-2" />
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              {sortOptions.map((option) => (
                <SelectItem key={option.value} value={option.value}>
                  {option.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          {/* Active Filters */}
          {activeFilterCount > 0 && (
            <>
              <div className="flex flex-wrap gap-2">
                {selectedFrameTypes.map((type) => (
                  <Badge key={type} variant="secondary" className="gap-1">
                    {type.replace("-", " ")}
                    <X
                      className="h-3 w-3 cursor-pointer"
                      onClick={() => {
                        const newTypes = selectedFrameTypes.filter((t) => t !== type);
                        updateFilter("frameType", newTypes.length > 0 ? newTypes.join(",") : null);
                      }}
                    />
                  </Badge>
                ))}
                {selectedGenders.map((gender) => (
                  <Badge key={gender} variant="secondary" className="gap-1">
                    {gender}
                    <X
                      className="h-3 w-3 cursor-pointer"
                      onClick={() => {
                        const newGenders = selectedGenders.filter((g) => g !== gender);
                        updateFilter("gender", newGenders.length > 0 ? newGenders.join(",") : null);
                      }}
                    />
                  </Badge>
                ))}
              </div>
              <Button variant="ghost" size="sm" onClick={clearAllFilters}>
                Clear All
              </Button>
            </>
          )}
        </div>

        {/* Main Content */}
        <div className="flex gap-8">
          {/* Desktop Sidebar Filters */}
          <aside className="hidden lg:block w-64 flex-shrink-0">
            <div className="sticky top-24 bg-card border rounded-lg p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-semibold">Filters</h3>
                {activeFilterCount > 0 && (
                  <Button variant="ghost" size="sm" onClick={clearAllFilters}>
                    Clear
                  </Button>
                )}
              </div>
              <FilterContent />
            </div>
          </aside>

          {/* Product Grid */}
          <div className="flex-1">
            <ProductGrid
              products={filteredProducts}
              emptyMessage="No products match your filters. Try adjusting your criteria."
            />
          </div>
        </div>
      </div>
    </Layout>
  );
}
