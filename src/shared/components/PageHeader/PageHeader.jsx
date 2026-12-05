export const PageHeader = ({ title, subtitle = "", badge = null, breadcrumb = null, actions = null, className = "mb-4" }) => {
    const containerClasses = ["d-flex flex-wrap align-items-center justify-content-between gap-3 d-print-none", className].filter(Boolean).join(" ");

    return (
        <div className={containerClasses}>
            <div className="min-w-0">
                {breadcrumb && <div className="mb-1">{breadcrumb}</div>}

                <div className="d-flex flex-wrap align-items-center gap-2">
                    <h2 className="page-title text-black mb-0">{title}</h2>
                    {badge}
                </div>

                {subtitle && <div className="text-muted small mt-1">{subtitle}</div>}
            </div>

            {actions && <div className="d-flex flex-wrap align-items-center justify-content-md-end gap-2">{actions}</div>}
        </div>
    );
};
