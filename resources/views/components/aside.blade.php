<aside id="layout-menu" class="layout-menu menu-vertical menu">
    <div class="app-brand demo ">
        <a href="{{ route('dashboard') }}" class="app-brand-link">
            <span class="app-brand-logo demo">
                <span class="text-primary">
                    <img src="{{ asset('assets/img/logo-bv/new/Logo_BV_Horizontal.png') }}" 
                        alt="Logo BV"
                        class="img-fluid logo-expanded">
                    <img src="{{ asset('assets/img/logo-bv/new/Logo_BV_Utama.png') }}" 
                        alt="Logo BV"
                        class="logo-collapsed"
                        height="35px">
                </span>
            </span>
            <span class="app-brand-text demo menu-text fw-bold ms-3"></span>
        </a>

        <a href="javascript:void(0);" class="layout-menu-toggle menu-link text-large ms-auto">
            <i class="icon-base ti menu-toggle-icon d-none d-xl-block"></i>
            <i class="icon-base ti tabler-x d-block d-xl-none"></i>
        </a>
    </div>

    <div class="menu-inner-shadow"></div>

    <ul class="menu-inner py-1">
        <!-- Page -->
        <li class="menu-item">
            <a href="{{ route('dashboard') }}" class="menu-link">
                <i class="menu-icon icon-base ti tabler-smart-home"></i>
                <div data-i18n="Dashboard">Dashboard</div>
            </a>
        </li>

        @can('access-visa')
        <li class="menu-header small">
            <span class="menu-header-text" data-i18n="Visa Applications">Visa Applications</span>
        </li>
        <li class="menu-item">
            <a href="javascript:void(0);" class="menu-link menu-toggle">
                <i class="menu-icon icon-base ti tabler-clipboard-text"></i>
                <div data-i18n="New Applications">New Applications</div>
            </a>

            <ul class="menu-sub">
                <li class="menu-item">
                    <a href="{{ route('visa-applications.index') }}" class="menu-link">
                        <div data-i18n="New Office">Office</div>
                    </a>
                </li>
                <li class="menu-item">
                    <a href="{{ route('visa-applications.index', ['type' => 'online']) }}" class="menu-link">
                        <div data-i18n="New Online">Online</div>
                    </a>
                </li>
                <li class="menu-item">
                    <a href="{{ route('visa-submissions.index') }}" class="menu-link">
                        <div data-i18n="New Submissions">Submissions</div>
                    </a>
                </li>
            </ul>
        </li>
        <li class="menu-item">
            <a href="javascript:void(0);" class="menu-link menu-toggle">
                <i class="menu-icon icon-base ti tabler-clipboard-text-filled"></i>
                <div data-i18n="Ext Applications">Ext Applications</div>
            </a>

            <ul class="menu-sub">
                <li class="menu-item">
                    <a href="{{ route('visa-applications.index', ['visa' => 'visa-ext']) }}" class="menu-link">
                        <div data-i18n="Ext Office">Office</div>
                    </a>
                </li>
                <li class="menu-item">
                    <a href="{{ route('visa-applications.index', ['visa' => 'visa-ext', 'type' => 'online']) }}" class="menu-link">
                        <div data-i18n="Ext Online">Online</div>
                    </a>
                </li>
                <li class="menu-item">
                    <a href="{{ route('visa-submissions.index', ['visa' => 'visa-ext']) }}" class="menu-link">
                        <div data-i18n="Ext Submissions">Submissions</div>
                    </a>
                </li>
            </ul>
        </li>
        @endcan

        @can('access-kitas')
        <li class="menu-header small">
            <span class="menu-header-text" data-i18n="Kitas Applications">Kitas Applications</span>
        </li>
        <li class="menu-item">
            <a href="javascript:void(0);" class="menu-link menu-toggle">
                <i class="menu-icon icon-base ti tabler-clipboard-text"></i>
                <div data-i18n="New Applications">New Applications</div>
            </a>

            <ul class="menu-sub">
                <li class="menu-item">
                    <a href="{{ route('kitas-applications.index') }}" class="menu-link">
                        <div data-i18n="New Office">Office</div>
                    </a>
                </li>
                <li class="menu-item">
                    <a href="{{ route('kitas-applications.index', ['type' => 'online']) }}" class="menu-link">
                        <div data-i18n="New Online">Online</div>
                    </a>
                </li>
                <li class="menu-item">
                    <a href="{{ route('kitas-submissions.index') }}" class="menu-link">
                        <div data-i18n="New Submissions">Submissions</div>
                    </a>
                </li>
            </ul>
        </li>
        <li class="menu-item">
            <a href="javascript:void(0);" class="menu-link menu-toggle">
                <i class="menu-icon icon-base ti tabler-clipboard-text-filled"></i>
                <div data-i18n="Ext Applications">Ext Applications</div>
            </a>

            <ul class="menu-sub">
                <li class="menu-item">
                    <a href="{{ route('kitas-applications.index', ['visa' => 'visa-ext']) }}" class="menu-link">
                        <div data-i18n="Ext Office">Office</div>
                    </a>
                </li>
                <li class="menu-item">
                    <a href="{{ route('kitas-applications.index', ['visa' => 'visa-ext', 'type' => 'online']) }}" class="menu-link">
                        <div data-i18n="Ext Online">Online</div>
                    </a>
                </li>
                <li class="menu-item">
                    <a href="{{ route('kitas-submissions.index', ['visa' => 'visa-ext']) }}" class="menu-link">
                        <div data-i18n="Ext Submissions">Submissions</div>
                    </a>
                </li>
            </ul>
        </li>
        @endcan

        <li class="menu-header small">
            <span class="menu-header-text" data-i18n="Document Applications">Document Applications</span>
        </li>
        @can('access-kitas')
        <li class="menu-item">
            <a href="#" class="menu-link">
                <i class="menu-icon icon-base ti tabler-files"></i>
                <div data-i18n="Legal Documents">Legal Documents</div>
            </a>
        </li>
        <li class="menu-item">
            <a href="#" class="menu-link">
                <i class="menu-icon icon-base ti tabler-building-bank"></i>
                <div data-i18n="Company Formation">Company Formation</div>
            </a>
        </li>
        <li class="menu-item">
            <a href="#" class="menu-link">
                <i class="menu-icon icon-base ti tabler-clipboard-filled"></i>
                <div data-i18n="Other Documents">Other Documents</div>
            </a>
        </li>
        @endcan
        <li class="menu-item">
            <a href="#" class="menu-link">
                <i class="menu-icon icon-base ti tabler-id"></i>
                <div data-i18n="Other Immigration Services">Other Immigration Services</div>
            </a>
        </li>
        <li class="menu-item">
            <a href="#" class="menu-link">
                <i class="menu-icon icon-base ti tabler-list-details"></i>
                <div data-i18n="Document Submissions">Submissions</div>
            </a>
        </li>

        <li class="menu-header small">
            <span class="menu-header-text" data-i18n="Report">Report</span>
        </li>
        <li class="menu-item">
            <a href="#" class="menu-link">
                <i class="menu-icon icon-base ti tabler-report-search"></i>
                <div data-i18n="Submissions Report">Submissions Report</div>
            </a>
        </li>
    </ul>
</aside>

<div class="menu-mobile-toggler d-xl-none rounded-1">
    <a href="javascript:void(0);" class="layout-menu-toggle menu-link text-large text-bg-secondary p-2 rounded-1">
        <i class="ti tabler-menu icon-base"></i>
        <i class="ti tabler-chevron-right icon-base"></i>
    </a>
</div>

<style>
    /* Default state (Expanded) */
    .app-brand-logo .logo-collapsed {
        display: none !important;
    }
    .app-brand-logo .logo-expanded {
        display: block !important;
    }

    /* Collapsed state */
    html.layout-menu-collapsed .app-brand-logo .logo-collapsed {
        display: block !important;
    }
    html.layout-menu-collapsed .app-brand-logo .logo-expanded {
        display: none !important;
    }

    /* Toggle Button Visibility */
    html.layout-menu-collapsed .layout-menu-toggle {
        display: none !important;
    }
    html.layout-menu-collapsed #layout-menu:hover .layout-menu-toggle {
        display: block !important;
    }

    /* Logo Visibility on Hover (Collapsed State) */
    html.layout-menu-collapsed #layout-menu:hover .app-brand-logo .logo-collapsed {
        display: none !important;
    }
    html.layout-menu-collapsed #layout-menu:hover .app-brand-logo .logo-expanded {
        display: block !important;
    }
</style>