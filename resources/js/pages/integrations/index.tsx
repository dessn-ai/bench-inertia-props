import { Head } from '@inertiajs/react';

type Integration = {
    id: number;
    name: string;
    provider: string;
    lastSyncedAt: string | null;
};

type IntegrationsProps = {
    connectors: Integration[];
    canConnect: boolean;
};

export default function Integrations(props: IntegrationsProps) {
    const all = [...props.connectors];
    return (
        <>
            <Head title="Integrations" />
            <div className="flex flex-col gap-3 p-4">
                <h1 className="text-xl font-semibold">Integrations ({all.length})</h1>
                {all.map((connector) => (
                    <div key={connector.id} className="rounded-xl border p-4">
                        <p className="font-medium">{connector.name}</p>
                        <p className="text-sm text-muted-foreground">
                            {connector.provider} · {connector.lastSyncedAt ? new Date(connector.lastSyncedAt).toLocaleDateString() : 'never synced'}
                        </p>
                    </div>
                ))}
                {props.canConnect && <button className="self-start rounded-md border px-3 py-2">Connect</button>}
            </div>
        </>
    );
}

Integrations.layout = {
    breadcrumbs: [{ title: 'Integrations', href: '/integrations' }],
};
