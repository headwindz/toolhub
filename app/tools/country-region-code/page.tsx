"use client";

import { useLanguage } from '@/components/language'
import { ToolLayout } from "@/components/tool-layout";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { AlertCircle, Globe, Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { CountryCard } from "./country-card";
import { KnowledgeSection } from "@/components/knowledge-section";
import guide from "./knowledge.md";
import countryData from "./countries.json";

export default function CountryCodePage() {
  const { t, zh } = useLanguage()
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [codeOnly, setCodeOnly] = useState(false);
  const countries = useMemo(() => {
    if (!zh) return countryData;
    const regions = new Intl.DisplayNames("zh-CN", { type: "region" });
    return countryData.map((country) => ({
      ...country,
      name: regions.of(country.alpha2) ?? country.name,
    }));
  }, [zh]);

  // Debounce search query
  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedQuery(searchQuery);
    }, 300);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  const filteredCountries = useMemo(() => {
    if (!debouncedQuery.trim()) return countries;

    const query = debouncedQuery.toLowerCase();
    return countries.filter((country, index) => {
      if (codeOnly) {
        return (
          country.alpha2.toLowerCase().includes(query) ||
          country.alpha3.toLowerCase().includes(query)
        );
      }
      return (
        countryData[index].name.toLowerCase().includes(query) ||
        country.calling.includes(query) ||
        country.name.toLowerCase().includes(query) ||
        country.alpha2.toLowerCase().includes(query) ||
        country.alpha3.toLowerCase().includes(query)
      );
    });
  }, [debouncedQuery, countries, codeOnly]);

  const renderContent = () => {
    return (
      <>
        <Card className="border-2 p-6">
          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="search">{t("Search Countries")}</Label>
              <div className="relative">
                <Search className="h-4 text-muted-foreground top-1/2 left-3 w-4 -translate-y-1/2 absolute" />
                <Input
                  id="search"
                  placeholder={
                    codeOnly
                      ? t("Search by country code...")
                      : t("Search by name, code, or calling code...")
                  }
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <div className="flex space-x-2 items-center">
              <Checkbox
                id="codeOnly"
                checked={codeOnly}
                onCheckedChange={(checked) => setCodeOnly(checked as boolean)}
              />
              <label
                htmlFor="codeOnly"
                className="cursor-pointer font-medium text-sm leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
              >
                {t("Search by country code only (Alpha-2, Alpha-3)")}
              </label>
            </div>
            <p className="text-xs text-muted-foreground">
              {zh ? `共 ${filteredCountries.length} 个国家和地区` : searchQuery.trim()
                ? `Found ${filteredCountries.length} ${filteredCountries.length === 1 ? "country" : "countries"}`
                : `Showing all ${filteredCountries.length} countries`}
            </p>
          </div>
        </Card>

        {zh ? `共 ${filteredCountries.length} 个国家和地区` : searchQuery.trim() && filteredCountries.length === 0 && (
          <Card className="border-2 text-center p-12">
            <AlertCircle className="mx-auto h-12 text-muted-foreground mb-4 w-12" />
            <h3 className="font-semibold text-lg mb-2">{t("No countries found")}</h3>
            <p className="text-sm text-muted-foreground">
              {t("Try a different search term")}
            </p>
          </Card>
        )}

        <p className="text-xs text-muted-foreground">
          {t("Data:")}{" "}
          <a href="https://github.com/mledoze/countries" className="underline">
            mledoze/countries
          </a>{" "}
          ({" "}
          <a
            href="https://opendatacommons.org/licenses/odbl/1-0/"
            className="underline"
          >
            ODbL 1.0
          </a>
          ).
        </p>

        <div className="grid gap-4">
          {filteredCountries.map((country) => (
            <CountryCard key={country.alpha2} country={country} />
          ))}
        </div>
      </>
    );
  };

  return (
    <ToolLayout
      title="Country/Region Code Lookup"
      description="Search country/regions codes"
      icon={Globe}
      badges={[{ label: "Reference" }, { label: "International" }]}
    >
      {renderContent()}
      <KnowledgeSection markdown={guide} />
    </ToolLayout>
  );
}
