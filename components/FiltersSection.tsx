"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CATEGORIES_DATA } from "@/data/categories";
import { ZONES_DATA } from "@/data/zones";
import { useFilterStore } from "@/store/filtersStore";
import { Calendar, MapPin, Tag, TrendingUp } from "lucide-react";
import { Button } from "./ui/button";

export const FiltersSection = () => {
  const { selectedCategory, setSelectedCategory, selectedZone, setSelectedZone, timePeriod, setSelectedTimePeriod } = useFilterStore();

  return (
    <Card className="border-slate-200">
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <TrendingUp className="h-5 w-5 text-slate-600" />
          Filtros
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid gap-4 md:grid-cols-3">
          <div className="space-y-2">
            <label className="text-sm font-medium flex items-center gap-2">
              <Tag className="h-4 w-4" />
              Categoria
            </label>
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger>
                <SelectValue placeholder="Seleccionar categoria" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas las categorias</SelectItem>
                {CATEGORIES_DATA.map((cat) => (
                  <SelectItem key={cat.id} value={cat.id}>
                    {cat.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium flex items-center gap-2">
              <MapPin className="h-4 w-4" />
              Zona
            </label>
            <Select value={selectedZone} onValueChange={setSelectedZone}>
              <SelectTrigger>
                <SelectValue placeholder="Seleccionar zona" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas las zonas</SelectItem>
                {ZONES_DATA.map((zone) => (
                  <SelectItem key={zone.id} value={zone.id}>
                    {zone.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              Periodo
            </label>
            <div className="flex gap-2">
              <Button
                variant={timePeriod === '7d' ? 'default' : 'outline'}
                onClick={() => setSelectedTimePeriod('7d')}
                className="flex-1"
                size="sm"
              >
                7 dias
              </Button>
              <Button
                variant={timePeriod === '30d' ? 'default' : 'outline'}
                onClick={() => setSelectedTimePeriod('30d')}
                className="flex-1"
                size="sm"
              >
                30 dias
              </Button>
              <Button
                variant={timePeriod === '90d' ? 'default' : 'outline'}
                onClick={() => setSelectedTimePeriod('90d')}
                className="flex-1"
                size="sm"
              >
                90 dias
              </Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}