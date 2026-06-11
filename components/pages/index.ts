// ============================================================
// AI RulePay - Page Components Barrel File
// Each page is a "use client" component exported from here
// The actual page logic remains in separate files
// ============================================================

// NOTE: In the full project, each page below is its own file:
//   components/pages/DashboardPage.tsx
//   components/pages/GroupChatPage.tsx
//   components/pages/TaskParserPage.tsx
//   components/pages/ComplianceCheckPage.tsx
//   components/pages/AutoDeductionPage.tsx
//   components/pages/TeamTreasuryPage.tsx
//   components/pages/WithdrawApprovalPage.tsx
//
// Each file contains the "use client" directive and exports
// a default React component that renders the full page content.
// The page logic from our earlier .jsx files goes into these
// with the following refactors applied:
//
// 1. Import icons from "lucide-react" instead of inline SVGs
// 2. Import mock data from "@/lib/mock-data"
// 3. Import hooks from "@/hooks"
// 4. Import shared components from "@/components/shared"
// 5. Import layout components from "@/components/layout"
// 6. Import utils from "@/lib/utils"
// 7. Use TypeScript types from "@/lib/types"
// 8. Use theme colors from "@/lib/constants"

export { default as DashboardPage } from "./DashboardPage";
export { default as GroupChatPage } from "./GroupChatPage";
export { default as TaskParserPage } from "./TaskParserPage";
export { default as ComplianceCheckPage } from "./ComplianceCheckPage";
export { default as AutoDeductionPage } from "./AutoDeductionPage";
export { default as TeamTreasuryPage } from "./TeamTreasuryPage";
export { default as WithdrawApprovalPage } from "./WithdrawApprovalPage";
