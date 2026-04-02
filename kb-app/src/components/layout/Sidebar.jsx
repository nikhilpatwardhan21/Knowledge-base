import React from 'react';
import {
  AgentsIcon, AIModelsIcon, LibraryIcon,
  PublishedIcon, MachinesIcon, QueuesIcon, TriggersIcon,
  JobsIcon, ExecutionsIcon, VaultIcon, KnowledgeBaseIcon,
  KeyStoreIcon, TenantIcon, IntegrationsIcon,
} from '../../assets/icons';

const NavItem = ({ icon: Icon, label, active = false }) => (
  <div
    className={`relative flex items-center gap-3 px-3 py-2 mx-2 rounded-lg cursor-pointer text-sm transition-all ${
      active
        ? 'bg-indigo-50 text-primary font-medium'
        : 'text-gray-500 hover:bg-gray-100 hover:text-gray-700'
    }`}
  >
    {active && (
      <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-6 bg-primary rounded-r-full" />
    )}
    <Icon className={`w-4 h-4 flex-shrink-0 ${active ? 'text-primary' : 'text-gray-400'}`} />
    <span>{label}</span>
  </div>
);

const SectionTitle = ({ title }) => (
  <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider px-5 mb-1 mt-4">
    {title}
  </p>
);

const Sidebar = () => {
  return (
    <aside className="w-56 flex-shrink-0 bg-gray-50 border-r border-gray-200 flex flex-col overflow-y-auto">
      <div className="py-3">
        <SectionTitle title="My Projects" />
        <NavItem icon={AgentsIcon} label="Agents" />
        <NavItem icon={AIModelsIcon} label="AI Models" />
        <NavItem icon={LibraryIcon} label="Library" />

        <SectionTitle title="Orchestrator" />
        <NavItem icon={PublishedIcon} label="Published" />
        <NavItem icon={MachinesIcon} label="Machines" />
        <NavItem icon={QueuesIcon} label="Queues" />
        <NavItem icon={TriggersIcon} label="Triggers" />
        <NavItem icon={JobsIcon} label="Jobs" />
        <NavItem icon={ExecutionsIcon} label="Executions" />
        <NavItem icon={VaultIcon} label="Vault" />
        <NavItem icon={KnowledgeBaseIcon} label="Knowledge Base" active />
        <NavItem icon={KeyStoreIcon} label="Key Store" />

        <SectionTitle title="Admin" />
        <NavItem icon={TenantIcon} label="Tenant" />
        <NavItem icon={IntegrationsIcon} label="Integrations" />
      </div>
    </aside>
  );
};

export default Sidebar;
