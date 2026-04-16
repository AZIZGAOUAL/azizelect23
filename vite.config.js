import React, { useEffect, useMemo, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Progress } from "@/components/ui/progress";
import { FolderOpen, FileText, Search, ShoppingCart, Receipt, PlusCircle, Archive, Users, Bell, AlertTriangle, CheckCircle2, Clock3, Download, Wallet, TrendingUp, CalendarDays, Lock, LogOut, RefreshCcw, ShieldCheck, Phone, MessageCircle, Building2, Printer, Menu, X, FileSpreadsheet } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from "recharts";
import { motion, AnimatePresence } from "framer-motion";

const APP_NAME = "Aziz-Elect-23";
const APP_PASSWORD = "Aziz90diogo";
const STORAGE_KEY = "aziz-elect-23-app-data-v2";
const SESSION_KEY = "aziz-elect-23-session-v2";
const TODAY_STRING = "2026-04-15";

const initialDocuments = [
  { id: 1, name: "Contrat Client Alpha.pdf", type: "Contrat", client: "Client Alpha", date: "2026-04-03", status: "Actif", notes: "Contrat principal signé.", category: "Commercial" },
  { id: 2, name: "Facture Beta 001.pdf", type: "Facture", client: "Entreprise Beta", date: "2026-04-09", status: "Payée", notes: "Facture réglée.", category: "Finance" },
  { id: 3, name: "Bon Achat Mars.xlsx", type: "Achat", client: "Interne", date: "2026-03-28", status: "Validé", notes: "Achats de fournitures.", category: "Administration" },
];

const initialPurchases = [
  { id: 1, item: "Ordinateur portable", supplier: "Tech Store", amount: 1200, date: "2026-04-01", status: "Payé", method: "Virement" },
  { id: 2, item: "Papeterie", supplier: "Bureau Plus", amount: 180, date: "2026-04-05", status: "En attente", method: "Espèces" },
  { id: 3, item: "Imprimante", supplier: "Office Matériel", amount: 350, date: "2026-04-10", status: "Payé", method: "Mobile Money" },
];

const initialInvoices = [
  { id: 1, invoiceNo: "FAC-2026-001", client: "Client Alpha", amount: 2500, dueDate: "2026-04-20", status: "Envoyée", createdAt: "2026-04-08" },
  { id: 2, invoiceNo: "FAC-2026-002", client: "Entreprise Beta", amount: 1800, dueDate: "2026-04-18", status: "Payée", createdAt: "2026-04-04" },
  { id: 3, invoiceNo: "FAC-2026-003", client: "Société Gamma", amount: 950, dueDate: "2026-04-25", status: "Brouillon", createdAt: "2026-04-12" },
];

const initialClients = [
  { id: 1, no: "C001", name: "Client Alpha", designation: "Installation électrique", qty: 2, unitPrice: 1250000, totalPrice: 2500000, email: "alpha@client.com", phone: "+224 600 00 00 01", city: "Conakry", balance: 2500 },
  { id: 2, no: "C002", name: "Entreprise Beta", designation: "Fourniture de câbles", qty: 5, unitPrice: 360000, totalPrice: 1800000, email: "contact@beta.com", phone: "+224 600 00 00 02", city: "Kindia", balance: 0 },
  { id: 3, no: "C003", name: "Société Gamma", designation: "Maintenance tableau", qty: 1, unitPrice: 950000, totalPrice: 950000, email: "admin@gamma.com", phone: "+224 600 00 00 03", city: "Labé", balance: 950 },
];

const money = (n) => `${Number(n || 0).toLocaleString()} GNF`;

function StatCard({ title, value, icon: Icon, help }) {
  return (
    <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
      <Card className="rounded-3xl shadow-sm border-0 bg-white">
        <CardContent className="p-5 flex items-start justify-between">
          <div>
            <p className="text-sm text-slate-500">{title}</p>
            <p className="text-2xl font-bold mt-1 text-slate-900">{value}</p>
            <p className="text-xs text-slate-500 mt-2">{help}</p>
          </div>
          <div className="p-3 rounded-2xl bg-amber-50 text-amber-700">
            <Icon className="h-5 w-5" />
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

function Table({ columns, rows }) {
  return (
    <div className="overflow-x-auto rounded-3xl border bg-white">
      <table className="w-full text-sm">
        <thead className="bg-slate-50">
          <tr>
            {columns.map((col) => (
              <th key={col.key} className="text-left p-3 font-medium whitespace-nowrap text-slate-700">{col.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="p-6 text-center text-slate-500">Aucune donnée trouvée.</td>
            </tr>
          ) : (
            rows.map((row, idx) => (
              <tr key={idx} className="border-t hover:bg-slate-50">
                {columns.map((col) => (
                  <td key={col.key} className="p-3 align-top text-slate-700">{row[col.key]}</td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

function MiniInfo({ icon: Icon, label, value, tone = "default" }) {
  const toneClass = tone === "danger" ? "bg-red-50" : tone === "success" ? "bg-emerald-50" : "bg-slate-50";
  return (
    <div className={`rounded-2xl p-4 ${toneClass} flex items-center gap-3`}>
      <div className="p-2 rounded-xl bg-white shadow-sm"><Icon className="h-4 w-4" /></div>
      <div>
        <p className="text-xs text-slate-500">{label}</p>
        <p className="font-semibold text-slate-900">{value}</p>
      </div>
    </div>
  );
}

function BrandHeader() {
  return (
    <div className="flex items-center gap-3">
      <div className="h-12 w-12 rounded-2xl bg-amber-500 text-white flex items-center justify-center shadow-sm">
        <Building2 className="h-6 w-6" />
      </div>
      <div>
        <h1 className="text-2xl md:text-3xl font-bold text-slate-900">{APP_NAME}</h1>
        <p className="text-sm text-slate-500">Gestion commerciale, clients, achats et factures</p>
      </div>
    </div>
  );
}

export default function ApplicationGestionTravail() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [loginPassword, setLoginPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [documents, setDocuments] = useState(initialDocuments);
  const [purchases, setPurchases] = useState(initialPurchases);
  const [invoices, setInvoices] = useState(initialInvoices);
  const [clients, setClients] = useState(initialClients);
  const [query, setQuery] = useState("");
  const [docFilter, setDocFilter] = useState("Tous");
  const [invoiceFilter, setInvoiceFilter] = useState("Toutes");

  const [newDocument, setNewDocument] = useState({ name: "", type: "Document", client: "", date: "", status: "Actif", notes: "", category: "Général" });
  const [newPurchase, setNewPurchase] = useState({ item: "", supplier: "", amount: "", date: "", status: "En attente", method: "Espèces" });
  const [newInvoice, setNewInvoice] = useState({ invoiceNo: "", client: "", amount: "", dueDate: "", status: "Brouillon", createdAt: TODAY_STRING });
  const [newClient, setNewClient] = useState({ no: "", name: "", designation: "", qty: "", unitPrice: "", totalPrice: "", email: "", phone: "", city: "", balance: 0 });

  const today = new Date(TODAY_STRING);

  useEffect(() => {
    const savedSession = typeof window !== "undefined" ? localStorage.getItem(SESSION_KEY) : null;
    if (savedSession === "open") setIsAuthenticated(true);

    const raw = typeof window !== "undefined" ? localStorage.getItem(STORAGE_KEY) : null;
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        if (parsed.documents) setDocuments(parsed.documents);
        if (parsed.purchases) setPurchases(parsed.purchases);
        if (parsed.invoices) setInvoices(parsed.invoices);
        if (parsed.clients) setClients(parsed.clients);
      } catch (error) {
        console.error("Erreur de chargement", error);
      }
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ documents, purchases, invoices, clients }));
  }, [documents, purchases, invoices, clients]);

  const handleLogin = () => {
    if (loginPassword === APP_PASSWORD) {
      setIsAuthenticated(true);
      setLoginError("");
      localStorage.setItem(SESSION_KEY, "open");
      return;
    }
    setLoginError("Mot de passe incorrect.");
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setLoginPassword("");
    setLoginError("");
    localStorage.removeItem(SESSION_KEY);
  };

  const downloadBackup = () => {
    const blob = new Blob([JSON.stringify({ documents, purchases, invoices, clients }, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "aziz-elect-23-sauvegarde.json";
    link.click();
    URL.revokeObjectURL(url);
  };

  const resetAllData = () => {
    setDocuments(initialDocuments);
    setPurchases(initialPurchases);
    setInvoices(initialInvoices);
    setClients(initialClients);
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ documents: initialDocuments, purchases: initialPurchases, invoices: initialInvoices, clients: initialClients }));
  };

  const printPage = () => {
    if (typeof window !== "undefined") window.print();
  };

  const filteredDocuments = useMemo(() => {
    const q = query.toLowerCase();
    return documents.filter((doc) => {
      const matchesSearch = [doc.name, doc.type, doc.client, doc.status, doc.notes, doc.category].join(" ").toLowerCase().includes(q);
      const matchesFilter = docFilter === "Tous" ? true : doc.type === docFilter;
      return matchesSearch && matchesFilter;
    });
  }, [documents, query, docFilter]);

  const filteredInvoices = useMemo(() => invoices.filter((inv) => (invoiceFilter === "Toutes" ? true : inv.status === invoiceFilter)), [invoices, invoiceFilter]);

  const totalPurchases = purchases.reduce((sum, p) => sum + Number(p.amount || 0), 0);
  const totalInvoices = invoices.reduce((sum, i) => sum + Number(i.amount || 0), 0);
  const paidInvoices = invoices.filter((i) => i.status === "Payée");
  const totalPaidInvoices = paidInvoices.reduce((sum, i) => sum + Number(i.amount || 0), 0);
  const pendingInvoices = invoices.filter((i) => i.status !== "Payée");
  const pendingAmount = pendingInvoices.reduce((sum, i) => sum + Number(i.amount || 0), 0);
  const overdueCount = invoices.filter((i) => i.status !== "Payée" && new Date(i.dueDate) < today).length;
  const purchasePaidPercent = purchases.length ? Math.round((purchases.filter((p) => p.status === "Payé").length / purchases.length) * 100) : 0;

  const chartData = [
    { name: "Documents", total: documents.length },
    { name: "Achats", total: purchases.length },
    { name: "Factures", total: invoices.length },
    { name: "Clients", total: clients.length },
  ];

  const invoiceStatusData = [
    { name: "Payées", value: invoices.filter((i) => i.status === "Payée").length },
    { name: "Envoyées", value: invoices.filter((i) => i.status === "Envoyée").length },
    { name: "Brouillons", value: invoices.filter((i) => i.status === "Brouillon").length },
  ];

  const addDocument = () => {
    if (!newDocument.name || !newDocument.date) return;
    setDocuments([{ id: Date.now(), ...newDocument }, ...documents]);
    setNewDocument({ name: "", type: "Document", client: "", date: "", status: "Actif", notes: "", category: "Général" });
  };

  const addPurchase = () => {
    if (!newPurchase.item || !newPurchase.amount || !newPurchase.date) return;
    setPurchases([{ id: Date.now(), ...newPurchase, amount: Number(newPurchase.amount) }, ...purchases]);
    setNewPurchase({ item: "", supplier: "", amount: "", date: "", status: "En attente", method: "Espèces" });
  };

  const addInvoice = () => {
    if (!newInvoice.invoiceNo || !newInvoice.client || !newInvoice.amount) return;
    setInvoices([{ id: Date.now(), ...newInvoice, amount: Number(newInvoice.amount) }, ...invoices]);
    setNewInvoice({ invoiceNo: "", client: "", amount: "", dueDate: "", status: "Brouillon", createdAt: TODAY_STRING });
  };

  const addClient = () => {
    if (!newClient.name) return;
    const qty = Number(newClient.qty || 0);
    const unitPrice = Number(newClient.unitPrice || 0);
    const totalPrice = newClient.totalPrice ? Number(newClient.totalPrice) : qty * unitPrice;
    setClients([{ id: Date.now(), ...newClient, qty, unitPrice, totalPrice }, ...clients]);
    setNewClient({ no: "", name: "", designation: "", qty: "", unitPrice: "", totalPrice: "", email: "", phone: "", city: "", balance: 0 });
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-100 via-amber-50 to-slate-200 flex items-center justify-center p-4">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md rounded-[32px] bg-white/95 backdrop-blur shadow-xl p-6 md:p-8 border border-white">
          <div className="text-center mb-6">
            <div className="mx-auto mb-4 flex h-20 w-20 items-center justify-center rounded-3xl bg-amber-500 text-white shadow-lg">
              <Lock className="h-9 w-9" />
            </div>
            <h1 className="text-3xl font-bold text-slate-900">{APP_NAME}</h1>
            <p className="text-slate-500 mt-2">Version finale prête pour publication sur Vercel.</p>
            <div className="mt-4 flex flex-wrap justify-center gap-2 text-sm">
              <Badge variant="secondary" className="rounded-xl"><Phone className="h-3.5 w-3.5 mr-1" />621541211</Badge>
              <Badge variant="secondary" className="rounded-xl"><Phone className="h-3.5 w-3.5 mr-1" />627832797</Badge>
              <Badge variant="secondary" className="rounded-xl"><MessageCircle className="h-3.5 w-3.5 mr-1" />WhatsApp 621541211</Badge>
            </div>
          </div>

          <Card className="rounded-3xl border-0 shadow-none bg-slate-50">
            <CardContent className="p-5 space-y-4">
              <div>
                <Label>Nom du business</Label>
                <Input value={APP_NAME} disabled className="mt-1 rounded-2xl bg-white" />
              </div>
              <div>
                <Label>Mot de passe</Label>
                <Input
                  type="password"
                  value={loginPassword}
                  onChange={(e) => setLoginPassword(e.target.value)}
                  placeholder="Entrez votre mot de passe"
                  className="mt-1 rounded-2xl bg-white"
                  onKeyDown={(e) => { if (e.key === "Enter") handleLogin(); }}
                />
              </div>
              {loginError ? <p className="text-sm text-red-600">{loginError}</p> : null}
              <Button onClick={handleLogin} className="w-full rounded-2xl h-11 bg-amber-500 hover:bg-amber-600 text-white">Se connecter</Button>
              <div className="rounded-2xl bg-white p-4 text-sm text-slate-500">
                <div className="flex items-center gap-2 font-medium text-slate-900 mb-2">
                  <ShieldCheck className="h-4 w-4 text-emerald-600" />
                  Sécurité et sauvegarde
                </div>
                <p>Les données sont enregistrées automatiquement sur cet appareil et peuvent être exportées à tout moment.</p>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 print:bg-white">
      <div className="sticky top-0 z-20 border-b bg-white/90 backdrop-blur print:hidden">
        <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between gap-4">
          <BrandHeader />
          <div className="hidden lg:flex items-center gap-2">
            <Button variant="outline" className="rounded-2xl" onClick={printPage}><Printer className="h-4 w-4 mr-2" />Imprimer</Button>
            <Button variant="outline" className="rounded-2xl" onClick={downloadBackup}><Download className="h-4 w-4 mr-2" />Exporter</Button>
            <Button variant="outline" className="rounded-2xl" onClick={handleLogout}><LogOut className="h-4 w-4 mr-2" />Déconnexion</Button>
          </div>
          <Button variant="outline" size="icon" className="lg:hidden rounded-2xl" onClick={() => setMobileMenuOpen((s) => !s)}>
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} className="lg:hidden border-t bg-white">
              <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col gap-2">
                <Button variant="outline" className="rounded-2xl justify-start" onClick={printPage}><Printer className="h-4 w-4 mr-2" />Imprimer</Button>
                <Button variant="outline" className="rounded-2xl justify-start" onClick={downloadBackup}><Download className="h-4 w-4 mr-2" />Exporter</Button>
                <Button variant="outline" className="rounded-2xl justify-start" onClick={handleLogout}><LogOut className="h-4 w-4 mr-2" />Déconnexion</Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="max-w-7xl mx-auto p-4 md:p-8 space-y-6">
        <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="rounded-[28px] bg-gradient-to-r from-slate-900 to-slate-800 text-white p-6 shadow-sm overflow-hidden relative">
          <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-amber-500/20 blur-2xl" />
          <div className="absolute right-20 bottom-0 h-32 w-32 rounded-full bg-white/5 blur-2xl" />
          <div className="relative flex flex-col xl:flex-row xl:items-center xl:justify-between gap-4">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">Tableau de bord professionnel</h2>
              <p className="text-slate-300 mt-2 max-w-3xl">Site web final optimisé pour téléphone et ordinateur, prêt à être publié sur Vercel.</p>
              <div className="mt-4 flex flex-wrap gap-3 text-sm">
                <Badge className="rounded-xl bg-white/10 text-white hover:bg-white/10">Entreprise : {APP_NAME}</Badge>
                <Badge className="rounded-xl bg-white/10 text-white hover:bg-white/10">Téléphone : 621541211</Badge>
                <Badge className="rounded-xl bg-white/10 text-white hover:bg-white/10">Téléphone : 627832797</Badge>
                <Badge className="rounded-xl bg-white/10 text-white hover:bg-white/10">WhatsApp : 621541211</Badge>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full xl:w-auto">
              <MiniInfo icon={Bell} label="Alertes" value={`${overdueCount} facture(s) en retard`} tone={overdueCount ? "danger" : "success"} />
              <MiniInfo icon={Wallet} label="En attente" value={money(pendingAmount)} />
              <MiniInfo icon={CalendarDays} label="Aujourd’hui" value="15/04/2026" />
            </div>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          <StatCard title="Documents" value={documents.length} icon={FolderOpen} help="Fichiers enregistrés" />
          <StatCard title="Achats totaux" value={money(totalPurchases)} icon={ShoppingCart} help="Suivi des dépenses" />
          <StatCard title="Factures émises" value={money(totalInvoices)} icon={Receipt} help="Montant total facturé" />
          <StatCard title="Encaissements" value={money(totalPaidInvoices)} icon={TrendingUp} help="Factures déjà payées" />
        </div>

        <div className="rounded-[28px] bg-white p-4 md:p-5 shadow-sm flex flex-col lg:flex-row gap-3 print:hidden">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-3 h-4 w-4 text-slate-400" />
            <Input className="pl-9 rounded-2xl h-11" placeholder="Rechercher un document, un client, une note..." value={query} onChange={(e) => setQuery(e.target.value)} />
          </div>
          <Select value={docFilter} onValueChange={setDocFilter}>
            <SelectTrigger className="rounded-2xl h-11 w-full lg:w-56 bg-white"><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value="Tous">Tous les documents</SelectItem>
              <SelectItem value="Document">Document</SelectItem>
              <SelectItem value="Contrat">Contrat</SelectItem>
              <SelectItem value="Facture">Facture</SelectItem>
              <SelectItem value="Achat">Achat</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
          <Card className="rounded-3xl shadow-sm border-0 bg-white xl:col-span-2">
            <CardHeader>
              <CardTitle>Vue d’ensemble</CardTitle>
              <CardDescription>Suivi rapide de votre activité principale.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={chartData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="total" radius={[10, 10, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-3xl shadow-sm border-0 bg-white">
            <CardHeader>
              <CardTitle>État des factures</CardTitle>
              <CardDescription>Répartition simple des statuts.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="h-56">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={invoiceStatusData} dataKey="value" nameKey="name" innerRadius={45} outerRadius={80} paddingAngle={3}>
                      {invoiceStatusData.map((entry, index) => <Cell key={`cell-${index}`} />)}
                    </Pie>
                    <Tooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-3">
                <div>
                  <div className="flex justify-between text-sm mb-1"><span>Achats payés</span><span>{purchasePaidPercent}%</span></div>
                  <Progress value={purchasePaidPercent} className="h-3" />
                </div>
                <div>
                  <div className="flex justify-between text-sm mb-1"><span>Factures payées</span><span>{invoices.length ? Math.round((paidInvoices.length / invoices.length) * 100) : 0}%</span></div>
                  <Progress value={invoices.length ? Math.round((paidInvoices.length / invoices.length) * 100) : 0} className="h-3" />
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-4">
          <Card className="rounded-3xl shadow-sm border-0 bg-white">
            <CardHeader>
              <CardTitle>Résumé intelligent et sauvegarde</CardTitle>
              <CardDescription>Les points importants à surveiller et les actions de sauvegarde.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <MiniInfo icon={AlertTriangle} label="Factures en retard" value={`${overdueCount} élément(s)`} tone={overdueCount ? "danger" : "success"} />
              <MiniInfo icon={Clock3} label="Factures non réglées" value={`${pendingInvoices.length} élément(s)`} />
              <MiniInfo icon={CheckCircle2} label="Clients enregistrés" value={`${clients.length} client(s)`} tone="success" />
              <div className="rounded-2xl p-4 bg-slate-50 space-y-3">
                <p className="text-sm font-semibold text-slate-900">Sauvegarde locale automatique</p>
                <p className="text-xs text-slate-500">Chaque ajout ou modification est enregistré automatiquement sur cet appareil.</p>
                <div className="flex flex-wrap gap-2">
                  <Button variant="outline" className="rounded-2xl" onClick={resetAllData}><RefreshCcw className="h-4 w-4 mr-2" />Réinitialiser</Button>
                  <Button className="rounded-2xl bg-amber-500 hover:bg-amber-600 text-white" onClick={downloadBackup}><FileSpreadsheet className="h-4 w-4 mr-2" />Télécharger</Button>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="rounded-3xl shadow-sm border-0 bg-white xl:col-span-2">
            <CardHeader>
              <CardTitle>Dernières activités</CardTitle>
              <CardDescription>Visualisez rapidement ce qui a été ajouté récemment.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {documents.slice(0, 3).map((doc) => (
                  <div key={doc.id} className="rounded-2xl border p-4 bg-slate-50">
                    <p className="font-semibold text-sm text-slate-900">{doc.name}</p>
                    <p className="text-xs text-slate-500 mt-1">{doc.type} • {doc.date}</p>
                    <Badge className="mt-3 rounded-xl" variant="secondary">{doc.status}</Badge>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        <Tabs defaultValue="documents" className="space-y-4">
          <TabsList className="grid grid-cols-2 md:grid-cols-5 gap-2 h-auto bg-transparent p-0">
            <TabsTrigger value="documents" className="rounded-2xl border bg-white data-[state=active]:shadow-sm"><FolderOpen className="h-4 w-4 mr-2" />Documents</TabsTrigger>
            <TabsTrigger value="achats" className="rounded-2xl border bg-white data-[state=active]:shadow-sm"><ShoppingCart className="h-4 w-4 mr-2" />Achats</TabsTrigger>
            <TabsTrigger value="factures" className="rounded-2xl border bg-white data-[state=active]:shadow-sm"><Receipt className="h-4 w-4 mr-2" />Factures</TabsTrigger>
            <TabsTrigger value="clients" className="rounded-2xl border bg-white data-[state=active]:shadow-sm"><Users className="h-4 w-4 mr-2" />Clients</TabsTrigger>
            <TabsTrigger value="archives" className="rounded-2xl border bg-white data-[state=active]:shadow-sm"><Archive className="h-4 w-4 mr-2" />Archives</TabsTrigger>
          </TabsList>

          <TabsContent value="documents">
            <Card className="rounded-3xl shadow-sm border-0 bg-white">
              <CardHeader className="flex flex-row items-center justify-between gap-3">
                <div>
                  <CardTitle>Documents enregistrés</CardTitle>
                  <CardDescription>Classement clair avec type, catégorie et notes.</CardDescription>
                </div>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="rounded-2xl bg-amber-500 hover:bg-amber-600 text-white"><PlusCircle className="h-4 w-4 mr-2" />Ajouter</Button>
                  </DialogTrigger>
                  <DialogContent className="rounded-3xl max-w-2xl">
                    <DialogHeader><DialogTitle>Nouveau document</DialogTitle></DialogHeader>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div><Label>Nom du document</Label><Input value={newDocument.name} onChange={(e) => setNewDocument({ ...newDocument, name: e.target.value })} /></div>
                      <div>
                        <Label>Type</Label>
                        <Select value={newDocument.type} onValueChange={(value) => setNewDocument({ ...newDocument, type: value })}>
                          <SelectTrigger><SelectValue /></SelectTrigger>
                          <SelectContent>
                            <SelectItem value="Document">Document</SelectItem>
                            <SelectItem value="Contrat">Contrat</SelectItem>
                            <SelectItem value="Facture">Facture</SelectItem>
                            <SelectItem value="Achat">Achat</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                      <div><Label>Client / Service</Label><Input value={newDocument.client} onChange={(e) => setNewDocument({ ...newDocument, client: e.target.value })} /></div>
                      <div><Label>Date</Label><Input type="date" value={newDocument.date} onChange={(e) => setNewDocument({ ...newDocument, date: e.target.value })} /></div>
                      <div><Label>Catégorie</Label><Input value={newDocument.category} onChange={(e) => setNewDocument({ ...newDocument, category: e.target.value })} /></div>
                      <div><Label>Statut</Label><Input value={newDocument.status} onChange={(e) => setNewDocument({ ...newDocument, status: e.target.value })} /></div>
                      <div className="md:col-span-2"><Label>Notes</Label><Textarea value={newDocument.notes} onChange={(e) => setNewDocument({ ...newDocument, notes: e.target.value })} /></div>
                    </div>
                    <Button onClick={addDocument} className="rounded-2xl w-full bg-amber-500 hover:bg-amber-600 text-white">Enregistrer le document</Button>
                  </DialogContent>
                </Dialog>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex flex-wrap gap-2">
                  <Badge variant="secondary" className="rounded-xl">Total: {filteredDocuments.length}</Badge>
                  <Badge variant="secondary" className="rounded-xl">Recherche instantanée</Badge>
                  <Badge variant="secondary" className="rounded-xl">Classement par type</Badge>
                  <Badge variant="secondary" className="rounded-xl">Catégories</Badge>
                </div>
                <Table columns={[{ key: "name", label: "Nom" }, { key: "type", label: "Type" }, { key: "category", label: "Catégorie" }, { key: "client", label: "Client / Service" }, { key: "date", label: "Date" }, { key: "status", label: "Statut" }]} rows={filteredDocuments} />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="achats">
            <Card className="rounded-3xl shadow-sm border-0 bg-white">
              <CardHeader className="flex flex-row items-center justify-between gap-3">
                <div>
                  <CardTitle>Gestion des achats</CardTitle>
                  <CardDescription>Ajout du mode de paiement et meilleur suivi.</CardDescription>
                </div>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="rounded-2xl bg-amber-500 hover:bg-amber-600 text-white"><PlusCircle className="h-4 w-4 mr-2" />Nouvel achat</Button>
                  </DialogTrigger>
                  <DialogContent className="rounded-3xl max-w-2xl">
                    <DialogHeader><DialogTitle>Ajouter un achat</DialogTitle></DialogHeader>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div><Label>Article</Label><Input value={newPurchase.item} onChange={(e) => setNewPurchase({ ...newPurchase, item: e.target.value })} /></div>
                      <div><Label>Fournisseur</Label><Input value={newPurchase.supplier} onChange={(e) => setNewPurchase({ ...newPurchase, supplier: e.target.value })} /></div>
                      <div><Label>Montant</Label><Input type="number" value={newPurchase.amount} onChange={(e) => setNewPurchase({ ...newPurchase, amount: e.target.value })} /></div>
                      <div><Label>Date</Label><Input type="date" value={newPurchase.date} onChange={(e) => setNewPurchase({ ...newPurchase, date: e.target.value })} /></div>
                      <div><Label>Statut</Label><Input value={newPurchase.status} onChange={(e) => setNewPurchase({ ...newPurchase, status: e.target.value })} /></div>
                      <div><Label>Mode de paiement</Label><Input value={newPurchase.method} onChange={(e) => setNewPurchase({ ...newPurchase, method: e.target.value })} /></div>
                    </div>
                    <Button onClick={addPurchase} className="rounded-2xl w-full bg-amber-500 hover:bg-amber-600 text-white">Enregistrer l’achat</Button>
                  </DialogContent>
                </Dialog>
              </CardHeader>
              <CardContent>
                <Table columns={[{ key: "item", label: "Article" }, { key: "supplier", label: "Fournisseur" }, { key: "amount", label: "Montant" }, { key: "date", label: "Date" }, { key: "method", label: "Paiement" }, { key: "status", label: "Statut" }]} rows={purchases.map((p) => ({ ...p, amount: money(p.amount) }))} />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="factures">
            <Card className="rounded-3xl shadow-sm border-0 bg-white">
              <CardHeader className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
                <div>
                  <CardTitle>Factures clients</CardTitle>
                  <CardDescription>Filtre par statut et suivi des échéances.</CardDescription>
                </div>
                <div className="flex gap-2">
                  <Select value={invoiceFilter} onValueChange={setInvoiceFilter}>
                    <SelectTrigger className="rounded-2xl w-44"><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Toutes">Toutes</SelectItem>
                      <SelectItem value="Brouillon">Brouillon</SelectItem>
                      <SelectItem value="Envoyée">Envoyée</SelectItem>
                      <SelectItem value="Payée">Payée</SelectItem>
                    </SelectContent>
                  </Select>
                  <Dialog>
                    <DialogTrigger asChild>
                      <Button className="rounded-2xl bg-amber-500 hover:bg-amber-600 text-white"><PlusCircle className="h-4 w-4 mr-2" />Nouvelle facture</Button>
                    </DialogTrigger>
                    <DialogContent className="rounded-3xl max-w-2xl">
                      <DialogHeader><DialogTitle>Ajouter une facture</DialogTitle></DialogHeader>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div><Label>Numéro</Label><Input value={newInvoice.invoiceNo} onChange={(e) => setNewInvoice({ ...newInvoice, invoiceNo: e.target.value })} /></div>
                        <div><Label>Client</Label><Input value={newInvoice.client} onChange={(e) => setNewInvoice({ ...newInvoice, client: e.target.value })} /></div>
                        <div><Label>Montant</Label><Input type="number" value={newInvoice.amount} onChange={(e) => setNewInvoice({ ...newInvoice, amount: e.target.value })} /></div>
                        <div><Label>Date d’échéance</Label><Input type="date" value={newInvoice.dueDate} onChange={(e) => setNewInvoice({ ...newInvoice, dueDate: e.target.value })} /></div>
                        <div className="md:col-span-2"><Label>Statut</Label><Input value={newInvoice.status} onChange={(e) => setNewInvoice({ ...newInvoice, status: e.target.value })} /></div>
                      </div>
                      <Button onClick={addInvoice} className="rounded-2xl w-full bg-amber-500 hover:bg-amber-600 text-white">Enregistrer la facture</Button>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardHeader>
              <CardContent>
                <Table columns={[{ key: "invoiceNo", label: "N° Facture" }, { key: "client", label: "Client" }, { key: "amount", label: "Montant" }, { key: "createdAt", label: "Créée le" }, { key: "dueDate", label: "Échéance" }, { key: "status", label: "Statut" }]} rows={filteredInvoices.map((i) => ({ ...i, amount: money(i.amount) }))} />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="clients">
            <Card className="rounded-3xl shadow-sm border-0 bg-white">
              <CardHeader className="flex flex-row items-center justify-between gap-3">
                <div>
                  <CardTitle>Tableau de bord clients</CardTitle>
                  <CardDescription>Suivi des clients avec numéro, désignation, quantité, prix unitaire et prix total.</CardDescription>
                </div>
                <Dialog>
                  <DialogTrigger asChild>
                    <Button className="rounded-2xl bg-amber-500 hover:bg-amber-600 text-white"><PlusCircle className="h-4 w-4 mr-2" />Ajouter un client</Button>
                  </DialogTrigger>
                  <DialogContent className="rounded-3xl max-w-2xl">
                    <DialogHeader><DialogTitle>Nouveau client</DialogTitle></DialogHeader>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div><Label>N°</Label><Input value={newClient.no} onChange={(e) => setNewClient({ ...newClient, no: e.target.value })} /></div>
                      <div><Label>Nom</Label><Input value={newClient.name} onChange={(e) => setNewClient({ ...newClient, name: e.target.value })} /></div>
                      <div><Label>Désignation</Label><Input value={newClient.designation} onChange={(e) => setNewClient({ ...newClient, designation: e.target.value })} /></div>
                      <div><Label>Qté</Label><Input type="number" value={newClient.qty} onChange={(e) => {
                        const qty = e.target.value;
                        setNewClient({ ...newClient, qty, totalPrice: String(Number(qty || 0) * Number(newClient.unitPrice || 0)) });
                      }} /></div>
                      <div><Label>Prix unitaire</Label><Input type="number" value={newClient.unitPrice} onChange={(e) => {
                        const unitPrice = e.target.value;
                        setNewClient({ ...newClient, unitPrice, totalPrice: String(Number(unitPrice || 0) * Number(newClient.qty || 0)) });
                      }} /></div>
                      <div><Label>Prix total</Label><Input type="number" value={newClient.totalPrice} onChange={(e) => setNewClient({ ...newClient, totalPrice: e.target.value })} /></div>
                      <div><Label>Email</Label><Input value={newClient.email} onChange={(e) => setNewClient({ ...newClient, email: e.target.value })} /></div>
                      <div><Label>Téléphone</Label><Input value={newClient.phone} onChange={(e) => setNewClient({ ...newClient, phone: e.target.value })} /></div>
                      <div><Label>Ville</Label><Input value={newClient.city} onChange={(e) => setNewClient({ ...newClient, city: e.target.value })} /></div>
                    </div>
                    <Button onClick={addClient} className="rounded-2xl w-full bg-amber-500 hover:bg-amber-600 text-white">Enregistrer le client</Button>
                  </DialogContent>
                </Dialog>
              </CardHeader>
              <CardContent>
                <Table columns={[{ key: "no", label: "N°" }, { key: "name", label: "Nom" }, { key: "designation", label: "Désignation" }, { key: "qty", label: "Qty" }, { key: "unitPrice", label: "Prix unitaire" }, { key: "totalPrice", label: "Total prix" }, { key: "phone", label: "Téléphone" }, { key: "city", label: "Ville" }]} rows={clients.map((c) => ({ ...c, unitPrice: money(c.unitPrice), totalPrice: money(c.totalPrice) }))} />
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="archives">
            <Card className="rounded-3xl shadow-sm border-0 bg-white">
              <CardHeader>
                <CardTitle>Archives</CardTitle>
                <CardDescription>Zone améliorée pour conserver les anciens dossiers.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="rounded-2xl border border-dashed p-6 text-center bg-slate-50">
                    <FileText className="mx-auto h-9 w-9 text-slate-400 mb-3" />
                    <h3 className="font-semibold text-slate-900">Documents terminés</h3>
                    <p className="text-sm text-slate-500 mt-2">Conservez les anciens contrats et pièces validées.</p>
                  </div>
                  <div className="rounded-2xl border border-dashed p-6 text-center bg-slate-50">
                    <Receipt className="mx-auto h-9 w-9 text-slate-400 mb-3" />
                    <h3 className="font-semibold text-slate-900">Anciennes factures</h3>
                    <p className="text-sm text-slate-500 mt-2">Gardez un historique des paiements et des factures émises.</p>
                  </div>
                  <div className="rounded-2xl border border-dashed p-6 text-center bg-slate-50">
                    <Archive className="mx-auto h-9 w-9 text-slate-400 mb-3" />
                    <h3 className="font-semibold text-slate-900">Historique complet</h3>
                    <p className="text-sm text-slate-500 mt-2">Retrouvez rapidement vos anciennes données quand vous en avez besoin.</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
