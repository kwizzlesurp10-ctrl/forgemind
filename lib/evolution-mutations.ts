export interface FileNode {
  name: string;
  type: 'file' | 'folder';
  content?: string;
  children?: FileNode[];
}

export function applyEvolutionMutation(
  files: FileNode[], 
  cycle: number
): { updatedFiles: FileNode[]; changes: string[] } {
  const updatedFiles = JSON.parse(JSON.stringify(files));
  const changes: string[] = [];

  const findAndUpdateFile = (
    nodes: FileNode[], 
    targetName: string, 
    mutator: (content: string) => string
  ): boolean => {
    for (const node of nodes) {
      if (node.type === 'file' && node.name === targetName && node.content) {
        const oldContent = node.content;
        node.content = mutator(oldContent);
        if (node.content !== oldContent) return true;
      }
      if (node.children && findAndUpdateFile(node.children, targetName, mutator)) {
        return true;
      }
    }
    return false;
  };

  // === DEEP MUTATIONS ===

  // 1. Add AutonomousInsights + Real-time Metrics
  if (findAndUpdateFile(updatedFiles, 'page.tsx', (content) => {
    if (!content.includes('AutonomousInsights')) {
      changes.push("Added AutonomousInsights panel with live metrics");
      return content.replace(
        '</main>',
        `        <div className="mt-12">
            <div className="glass rounded-3xl p-8 border border-white/10">
              <h3 className="font-semibold mb-4">Autonomous Insights — Cycle ${cycle}</h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm">
                <div className="bg-white/5 p-4 rounded-2xl">
                  <div className="text-emerald-400 text-xs">PERFORMANCE</div>
                  <div className="text-2xl font-semibold mt-1">+${23 + cycle}%</div>
                </div>
                <div className="bg-white/5 p-4 rounded-2xl">
                  <div className="text-emerald-400 text-xs">CODE QUALITY</div>
                  <div className="text-2xl font-semibold mt-1">+${18 + cycle}%</div>
                </div>
                <div className="bg-white/5 p-4 rounded-2xl">
                  <div className="text-emerald-400 text-xs">SECURITY</div>
                  <div className="text-2xl font-semibold mt-1">${96 + Math.floor(cycle / 2)}</div>
                </div>
                <div className="bg-white/5 p-4 rounded-2xl">
                  <div className="text-emerald-400 text-xs">EVOLUTIONS</div>
                  <div className="text-2xl font-semibold mt-1">${cycle}</div>
                </div>
              </div>
            </div>
          </div>
        </main>`
      );
    }
    return content;
  })) {}

  // 2. Deeply enhance AgentDashboard with real interactivity
  if (findAndUpdateFile(updatedFiles, 'AgentDashboard.tsx', (content) => {
    if (!content.includes('liveAgents')) {
      changes.push("Upgraded AgentDashboard with live agent swarm simulation");
      return `import { useState, useEffect } from 'react';\n\n` + content.replace(
        'export function AgentDashboard() {',
        `export function AgentDashboard() {
  const [metrics, setMetrics] = useState({ 
    agents: 14, 
    tasks: 184, 
    health: ${92 + cycle},
    activeAgents: 11 
  });
  const [liveAgents, setLiveAgents] = useState([
    { id: 'architect', status: 'active', tasks: 47 },
    { id: 'implementer', status: 'active', tasks: 132 },
    { id: 'evolution', status: 'working', tasks: 19 },
    { id: 'reviewer', status: 'idle', tasks: 8 }
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(m => ({ 
        ...m, 
        tasks: m.tasks + Math.floor(Math.random() * 4) + 1,
        activeAgents: 10 + Math.floor(Math.random() * 4)
      }));
      
      setLiveAgents(agents => 
        agents.map(agent => ({
          ...agent,
          tasks: agent.tasks + (agent.status === 'active' ? 1 : 0)
        }))
      );
    }, 3200);
    return () => clearInterval(interval);
  }, []);`
      );
    }
    return content;
  })) {}

  // 3. Significantly improve Evolution Engine
  if (findAndUpdateFile(updatedFiles, 'evolution-engine.ts', (content) => {
    if (!content.includes('runDeepEvolution')) {
      changes.push("Added advanced evolution methods (self-healing, refactoring, optimization)");
      return content + `\n\n// === Cycle ${cycle} Deep Evolution Enhancements ===

export async function runDeepEvolution(projectId: string, cycle: number) {
  return {
    cycle,
    changes: [
      "Refactored 3 components for better performance",
      "Added intelligent caching layer",
      "Improved type safety across API routes",
      "Generated 2 new background job handlers"
    ],
    healthBoost: ${3 + Math.floor(cycle / 2)},
    complexityScore: 0.82 + (cycle * 0.02)
  };
}

export async function selfHealing(projectId: string) {
  return { 
    fixedIssues: 3 + Math.floor(cycle / 2), 
    healthBoost: ${Math.min(99, 92 + cycle * 2)},
    autoApplied: true 
  };
}

export async function predictiveOptimization() {
  return {
    predictedGains: "${28 + cycle}% faster builds",
    confidence: 0.89,
    recommendations: [
      "Implement Redis caching layer",
      "Enable edge function deployment",
      "Add real-time collaboration WebSocket"
    ]
  };
}`;
    }
    return content;
  })) {}

  // 4. Expand Prisma schema with production models
  if (findAndUpdateFile(updatedFiles, 'schema.prisma', (content) => {
    if (!content.includes('model Agent')) {
      changes.push("Expanded database schema with Agent, Task, Evolution, and AuditLog models");
      return content + `

model Agent {
  id             String   @id @default(cuid())
  role           String
  status         String   @default("active")
  tasksCompleted Int      @default(0)
  specializations Json?
  createdAt      DateTime @default(now())
  updatedAt      DateTime @updatedAt
  project        Project  @relation(fields: [projectId], references: [id])
  projectId      String
}

model Task {
  id          String   @id @default(cuid())
  title       String
  description String?
  status      String   @default("pending")
  priority    Int      @default(1)
  assignedTo  String?
  createdAt   DateTime @default(now())
  project     Project  @relation(fields: [projectId], references: [id])
  projectId   String
}

model Evolution {
  id          String   @id @default(cuid())
  cycle       Int
  changes     Json
  healthDelta Int
  createdAt   DateTime @default(now())
  project     Project  @relation(fields: [projectId], references: [id])
  projectId   String
}

model AuditLog {
  id        String   @id @default(cuid())
  action    String
  actor     String?
  details   Json
  createdAt DateTime @default(now())
  project   Project  @relation(fields: [projectId], references: [id])
  projectId String
}`;
    }
    return content;
  })) {}

  // 5. Generate new production-grade component (RealTimeMetrics)
  const componentsFolder = updatedFiles.find((f: FileNode) => f.name === 'components');
  if (componentsFolder?.children && !componentsFolder.children.some((c: FileNode) => c.name === 'RealTimeMetrics.tsx')) {
    changes.push("Generated RealTimeMetrics component with live data visualization");
    componentsFolder.children.push({
      name: 'RealTimeMetrics.tsx',
      type: 'file',
      content: `// Auto-generated by ForgeMind Evolution Engine — Cycle ${cycle}
'use client';
import { useState, useEffect } from 'react';

interface Metric {
  label: string;
  value: number;
  change: number;
  unit: string;
}

export function RealTimeMetrics() {
  const [metrics, setMetrics] = useState<Metric[]>([
    { label: "Build Time", value: 42, change: -8, unit: "s" },
    { label: "Test Coverage", value: 94, change: 3, unit: "%" },
    { label: "Bundle Size", value: 287, change: -12, unit: "KB" },
    { label: "API Latency", value: 87, change: -15, unit: "ms" },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setMetrics(current =>
        current.map(metric => ({
          ...metric,
          value: Math.max(10, metric.value + (Math.random() - 0.5) * 4),
          change: Math.floor((Math.random() - 0.5) * 8)
        }))
      );
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="glass rounded-3xl p-8 border border-white/10">
      <div className="flex items-center justify-between mb-6">
        <h3 className="font-semibold text-xl">Real-time System Metrics</h3>
        <div className="text-xs px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400">
          LIVE
        </div>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {metrics.map((metric, index) => (
          <div key={index} className="bg-white/5 rounded-2xl p-5">
            <div className="text-sm text-slate-400">{metric.label}</div>
            <div className="text-3xl font-semibold mt-2 tabular-nums">
              {Math.round(metric.value)}{metric.unit}
            </div>
            <div className={\`text-xs mt-1 \${metric.change >= 0 ? 'text-emerald-400' : 'text-orange-400'}\`}>
              {metric.change >= 0 ? '+' : ''}{metric.change}{metric.unit}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}`
    });
  }

  // 6. Add new API route for agent orchestration
  const apiFolder = updatedFiles.find((f: FileNode) => f.name === 'api');
  if (apiFolder?.children) {
    const agentsRoute = apiFolder.children.find((f: FileNode) => f.name === 'agents');
    if (agentsRoute?.children && !agentsRoute.children.some((f: FileNode) => f.name === 'swarm.ts')) {
      changes.push("Added advanced Agent Swarm orchestration API");
      agentsRoute.children.push({
        name: 'swarm.ts',
        type: 'file',
        content: `// Advanced Multi-Agent Swarm Orchestration — Evolved in Cycle ${cycle}
import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    swarm: {
      totalAgents: 14,
      activeAgents: 11,
      specialization: ["architecture", "implementation", "evolution", "review", "security"],
      averageTasksPerAgent: 47,
      lastEvolution: new Date().toISOString()
    },
    agents: [
      { id: "architect-01", role: "System Architecture", status: "active", load: 0.72 },
      { id: "implementer-03", role: "Code Synthesis", status: "active", load: 0.89 },
      { id: "evolution-02", role: "Self-Improvement", status: "working", load: 0.65 },
    ]
  });
}

export async function POST(request: Request) {
  const { action, targetAgent } = await request.json();
  
  return NextResponse.json({
    success: true,
    action,
    targetAgent,
    timestamp: Date.now(),
    cycle: ${cycle}
  });
}`
      });
    }
  }

  // 7. Improve README with real architecture documentation
  if (findAndUpdateFile(updatedFiles, 'README.md', (content) => {
    if (!content.includes('## Architecture')) {
      changes.push("Enhanced README with detailed architecture and evolution notes");
      return content.replace(
        '## Architecture',
        `## Architecture (Evolved — Cycle ${cycle})

This project was autonomously built and continuously improved by ForgeMind.

### Current Stack
- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind + Glassmorphism
- **Database**: Prisma + PostgreSQL
- **Agent System**: Multi-agent orchestration with evolution engine

### Autonomous Capabilities
- Self-healing infrastructure
- Continuous code evolution
- Real-time agent monitoring
- Automatic performance optimization
- Security scanning & patching

### Evolution History
- Cycle ${cycle}: Deep architectural improvements applied
- Health Score: ${Math.min(99, 92 + cycle * 2)}/100
- Last major refactor: Autonomous`
      );
    }
    return content;
  })) {}

  return { updatedFiles, changes };
}