export type ToolId = 'cash-gap' | 'document-checklist' | 'workflow-builder' | 'tool-roi' | 'data-safety' | 'financing-explorer';
export type Purpose = 'working' | 'equipment' | 'expansion' | 'acquisition' | 'startup' | 'inventory';
export type BusinessStage = 'startup' | 'operating';
export type DocumentId = 'objective' | 'bank' | 'pl' | 'balance' | 'debt' | 'tax' | 'ar' | 'cash' | 'quote' | 'plan' | 'deal' | 'inventory' | 'owner';
export type ControlId = 'authorization' | 'policy' | 'minimize' | 'consent' | 'access' | 'records';
export type DocumentStatus = 'ready' | 'missing' | 'review';
export type ControlStatus = 'unknown' | 'no' | 'yes';
export interface CashInput { opening: number; reserve: number; months: {inflow: number; outflow: number}[]; receipts: number; costs: number }
export interface DocumentInput { purpose: Purpose; age: BusinessStage; states: Partial<Record<DocumentId, DocumentStatus>> }
export interface WorkflowInput { workflow: 'analysis' | 'forecast' | 'documents' | 'planning' | 'research'; mode: 'existing' | 'new' | 'broker' }
export interface ROIInput { cost: number; hours: number; rate: number; setup: number; months: number }
export interface SafetyInput { states: Partial<Record<ControlId, ControlStatus>> }
export interface FinancingInput { purpose: Purpose; timing: 'soon' | 'planned' | 'unknown' }
export interface InputMap { 'cash-gap': CashInput; 'document-checklist': DocumentInput; 'workflow-builder': WorkflowInput; 'tool-roi': ROIInput; 'data-safety': SafetyInput; 'financing-explorer': FinancingInput }
export interface CashRow { month: number; opening: number; inflow: number; outflow: number; balance: number }
export interface CashPlan { rows: CashRow[]; lowest: number; month: number; gap: number; reserve: number; ending: number; openingGap: number }
export interface CashOutput { baseline: CashPlan; scenario: CashPlan }
export interface DocumentResult { id: DocumentId; name: string; detail: string; status: DocumentStatus }
export interface WorkflowOutput { name: string; tools: string[]; steps: string[]; prompt: string; environment: string }
export interface ROIOutput { benefit: number; net: number; totalCost: number; totalBenefit: number; totalNet: number; breakEvenHours: number | null; payback: number | null; roi: number | null }
export interface SafetyResult { id: ControlId; name: string; detail: string; status: 'confirmed' | 'unresolved' | 'unknown' }
export interface SafetyOutput { results: SafetyResult[]; confirmed: number; unresolved: number }
export interface FinancingOutput { timing: string; structures: {name: string; question: string}[] }
export interface OutputMap { 'cash-gap': CashOutput; 'document-checklist': DocumentResult[]; 'workflow-builder': WorkflowOutput; 'tool-roi': ROIOutput; 'data-safety': SafetyOutput; 'financing-explorer': FinancingOutput }
export interface PreparationPackage { schemaVersion: 1; provenance: 'user' | 'synthetic'; steps: {[K in ToolId]: InputMap[K] | null} }
export interface ReportSection { key: ToolId; title: string; complete: boolean; lines: string[] }
export type Channel = 'blog' | 'group' | 'newsletter' | 'linkedin' | 'youtube' | 'partner' | 'website';
export const sdkVersion: '1.6.0';
export const schemaVersion: 1;
export const MAX_PACKAGE_BYTES: 65536;
export const toolIds: readonly ToolId[];
export function calculate<K extends ToolId>(tool: K, input: InputMap[K]): OutputMap[K];
export function cashGap(input: CashInput): CashOutput;
export function documents(input: DocumentInput): DocumentResult[];
export function workflow(input: WorkflowInput): WorkflowOutput;
export function roi(input: ROIInput): ROIOutput;
export function dataSafety(input: SafetyInput): SafetyOutput;
export function financing(input: FinancingInput): FinancingOutput;
export function validateStep<K extends ToolId>(tool: K, input: unknown): InputMap[K];
export function validatePackage(input: unknown): PreparationPackage;
export function parsePackage(text: string): PreparationPackage;
export function emptyPackage(): PreparationPackage;
export function demoPackage(): PreparationPackage;
export function saveStep<K extends ToolId>(pkg: PreparationPackage, tool: K, input: InputMap[K]): PreparationPackage;
export function clearStep(pkg: PreparationPackage, tool: ToolId): PreparationPackage;
export function packageJSON(pkg: PreparationPackage): string;
export function reportSections(pkg: PreparationPackage): ReportSection[];
export function reportText(pkg: PreparationPackage, markdown?: boolean): string;
export function completedCount(pkg: PreparationPackage): number;
export function embedSnippet(tool: ToolId, channel?: Channel, height?: number, params?: URLSearchParams): {url: string; html: string};
