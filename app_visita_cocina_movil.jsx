import React, { useEffect, useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Save, RotateCcw, Ruler, Home, Wrench, Camera, ClipboardList } from "lucide-react";

const STORAGE_KEY = "app_cocina_apuntes_simple_v1";

type CheckMap = {
  demoler: boolean;
  fontaneria: boolean;
  electricidad: boolean;
  alicatado: boolean;
  suelo: boolean;
  techo: boolean;
  muebles: boolean;
  encimera: boolean;
  electrodomesticos: boolean;
};

const defaultChecks: CheckMap = {
  demoler: true,
  fontaneria: true,
  electricidad: true,
  alicatado: true,
  suelo: true,
  techo: false,
  muebles: true,
  encimera: true,
  electrodomesticos: false,
};

const defaultState = {
  cliente: "",
  telefono: "",
  direccion: "",
  fecha: "",
  largo: "",
  ancho: "",
  alto: "",
  pared1: "",
  pared2: "",
  pared3: "",
  pared4: "",
  puerta: "",
  ventana: "",
  agua: "",
  desague: "",
  enchufes: "",
  gas: "",
  distribucionActual: "",
  distribucionNueva: "",
  acabados: "",
  electrodomesticosTexto: "",
  observaciones: "",
  fotos: "",
  checks: defaultChecks,
};

function Field({
  label,
  value,
  onChange,
  placeholder = "",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
}) {
  return (
    <div className="space-y-1">
      <label className="text-sm font-medium text-slate-700">{label}</label>
      <Input value={value} onChange={(e) => onChange(e.target.value)} placeholder={placeholder} className="rounded-2xl" />
    </div>
  );
}

function BoxCheck({
  label,
  checked,
  onChange,
}: {
  label: string;
  checked: boolean;
  onChange: (v: boolean) => void;
}) {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3">
      <Checkbox checked={checked} onCheckedChange={(v) => onChange(!!v)} />
      <span className="text-sm text-slate-700">{label}</span>
    </div>
  );
}

export default function App() {
  const [data, setData] = useState(defaultState);
  const [savedMessage, setSavedMessage] = useState("");

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      setData({ ...defaultState, ...parsed, checks: { ...defaultChecks, ...(parsed.checks || {}) } });
    } catch {
      localStorage.removeItem(STORAGE_KEY);
    }
  }, []);

  const progress = useMemo(() => {
    const values = Object.entries(data)
      .filter(([key]) => key !== "checks")
      .map(([, value]) => String(value).trim())
      .filter(Boolean).length;
    const checksDone = Object.values(data.checks).filter(Boolean).length;
    return Math.round(((values + checksDone) / 30) * 100);
  }, [data]);

  const setField = (key: keyof typeof defaultState, value: any) => {
    setData((prev) => ({ ...prev, [key]: value }));
  };

  const setCheck = (key: keyof CheckMap, value: boolean) => {
    setData((prev) => ({ ...prev, checks: { ...prev.checks, [key]: value } }));
  };

  const saveData = () => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    setSavedMessage("Datos guardados");
    setTimeout(() => setSavedMessage(""), 1500);
  };

  const resetData = () => {
    setData(defaultState);
    localStorage.removeItem(STORAGE_KEY);
    setSavedMessage("Ficha reiniciada");
    setTimeout(() => setSavedMessage(""), 1500);
  };

  return (
    <div className="min-h-screen bg-slate-100 p-4">
      <div className="mx-auto max-w-md space-y-4">
        <Card className="rounded-3xl border-0 shadow-xl">
          <CardHeader>
            <div className="flex items-start justify-between gap-3">
              <div>
                <CardTitle className="text-2xl font-bold text-slate-900">Ficha Cocina</CardTitle>
                <p className="mt-1 text-sm text-slate-600">Apuntes rápidos desde demolición hasta amueblado.</p>
              </div>
              <Badge className="rounded-xl">{progress}%</Badge>
            </div>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <Button className="rounded-2xl" onClick={saveData}><Save className="mr-2 h-4 w-4" />Guardar</Button>
              <Button variant="outline" className="rounded-2xl" onClick={resetData}><RotateCcw className="mr-2 h-4 w-4" />Reiniciar</Button>
            </div>
            {savedMessage ? <div className="text-sm text-slate-600">{savedMessage}</div> : null}
          </CardContent>
        </Card>

        <Card className="rounded-3xl border-0 shadow-lg">
          <CardHeader><CardTitle className="flex items-center gap-2"><Home className="h-4 w-4" />Cliente</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            <Field label="Cliente" value={data.cliente} onChange={(v) => setField("cliente", v)} />
            <Field label="Teléfono" value={data.telefono} onChange={(v) => setField("telefono", v)} />
            <Field label="Dirección" value={data.direccion} onChange={(v) => setField("direccion", v)} />
            <Field label="Fecha" value={data.fecha} onChange={(v) => setField("fecha", v)} placeholder="07/04/2026" />
          </CardContent>
        </Card>

        <Card className="rounded-3xl border-0 shadow-lg">
          <CardHeader><CardTitle className="flex items-center gap-2"><Ruler className="h-4 w-4" />Medidas</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-3 gap-2">
              <Field label="Largo" value={data.largo} onChange={(v) => setField("largo", v)} />
              <Field label="Ancho" value={data.ancho} onChange={(v) => setField("ancho", v)} />
              <Field label="Alto" value={data.alto} onChange={(v) => setField("alto", v)} />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Field label="Pared 1" value={data.pared1} onChange={(v) => setField("pared1", v)} />
              <Field label="Pared 2" value={data.pared2} onChange={(v) => setField("pared2", v)} />
              <Field label="Pared 3" value={data.pared3} onChange={(v) => setField("pared3", v)} />
              <Field label="Pared 4" value={data.pared4} onChange={(v) => setField("pared4", v)} />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Field label="Puerta" value={data.puerta} onChange={(v) => setField("puerta", v)} placeholder="ancho x alto" />
              <Field label="Ventana" value={data.ventana} onChange={(v) => setField("ventana", v)} placeholder="ancho x alto" />
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-3xl border-0 shadow-lg">
          <CardHeader><CardTitle className="flex items-center gap-2"><Wrench className="h-4 w-4" />Instalaciones</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            <Field label="Agua" value={data.agua} onChange={(v) => setField("agua", v)} placeholder="ubicación, estado..." />
            <Field label="Desagüe" value={data.desague} onChange={(v) => setField("desague", v)} placeholder="ubicación, estado..." />
            <Field label="Enchufes" value={data.enchufes} onChange={(v) => setField("enchufes", v)} placeholder="cantidad, puntos..." />
            <Field label="Gas" value={data.gas} onChange={(v) => setField("gas", v)} placeholder="sí, no, mover, anular..." />
          </CardContent>
        </Card>

        <Card className="rounded-3xl border-0 shadow-lg">
          <CardHeader><CardTitle className="flex items-center gap-2"><ClipboardList className="h-4 w-4" />Obra y amueblado</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            <div className="grid grid-cols-2 gap-2">
              <BoxCheck label="Demoler" checked={data.checks.demoler} onChange={(v) => setCheck("demoler", v)} />
              <BoxCheck label="Fontanería" checked={data.checks.fontaneria} onChange={(v) => setCheck("fontaneria", v)} />
              <BoxCheck label="Electricidad" checked={data.checks.electricidad} onChange={(v) => setCheck("electricidad", v)} />
              <BoxCheck label="Alicatado" checked={data.checks.alicatado} onChange={(v) => setCheck("alicatado", v)} />
              <BoxCheck label="Suelo" checked={data.checks.suelo} onChange={(v) => setCheck("suelo", v)} />
              <BoxCheck label="Techo" checked={data.checks.techo} onChange={(v) => setCheck("techo", v)} />
              <BoxCheck label="Muebles" checked={data.checks.muebles} onChange={(v) => setCheck("muebles", v)} />
              <BoxCheck label="Encimera" checked={data.checks.encimera} onChange={(v) => setCheck("encimera", v)} />
              <BoxCheck label="Electrodomésticos" checked={data.checks.electrodomesticos} onChange={(v) => setCheck("electrodomesticos", v)} />
            </div>
            <Field label="Distribución actual" value={data.distribucionActual} onChange={(v) => setField("distribucionActual", v)} placeholder="lineal, L, U..." />
            <Field label="Distribución nueva" value={data.distribucionNueva} onChange={(v) => setField("distribucionNueva", v)} placeholder="lineal, L, U..." />
            <Field label="Acabados / muebles" value={data.acabados} onChange={(v) => setField("acabados", v)} placeholder="colores, puertas, encimera..." />
            <Field label="Electrodomésticos" value={data.electrodomesticosTexto} onChange={(v) => setField("electrodomesticosTexto", v)} placeholder="horno, placa, campana..." />
          </CardContent>
        </Card>

        <Card className="rounded-3xl border-0 shadow-lg">
          <CardHeader><CardTitle className="flex items-center gap-2"><Camera className="h-4 w-4" />Fotos y observaciones</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            <Textarea
              value={data.fotos}
              onChange={(e) => setField("fotos", e.target.value)}
              placeholder="Qué fotos has tomado o faltan: paredes, enchufes, agua, suelo, techo..."
              className="min-h-24 rounded-2xl"
            />
            <Textarea
              value={data.observaciones}
              onChange={(e) => setField("observaciones", e.target.value)}
              placeholder="Apuntes libres: humedades, desniveles, rarezas, ideas, cosas del cliente..."
              className="min-h-32 rounded-2xl"
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
