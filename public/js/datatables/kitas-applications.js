/**
 * Kitas Applications DataTable
 * Handles DataTable initialization for kitas applications
 */

(function() {
    'use strict';

    // Wait for DOM to be ready
    $(document).ready(function() {
        initKitasDataTable();
    });

    /**
     * Initialize Kitas Applications DataTable
     */
    function initKitasDataTable() {
        // Configuration object that can be passed from Blade
        const config = window.visaDataTableConfig || {
            ajaxUrl: window.location.href,
            editRouteTemplate: '/kitas-applications/:id'
        };

        // Initialize DataTable
        const dt_kitas_table = $('#visa-data');

        if (dt_kitas_table.length) {
            const dt_kitas = dt_kitas_table.DataTable({
                processing: true,
                serverSide: true,
                ajax: config.ajaxUrl,
                columns: [
                    { data: 'full_name' },       // Name
                    { data: 'inv_number' },      // Invoice No
                    { data: 'trx_date' },        // Transaction Date
                    { data: 'service_name' },    // Service
                    { data: 'visa_expired_at' }, // Visa Expired
                    { data: 'process_at' },      // Processed at
                    { data: 'full_name' },       // Personal Detail (reuse full_name)
                    { data: 'doc_status' },      // Doc Status
                    { data: 'trx_status' },      // Transaction Status
                    { data: '_id' }              // Action
                ],
                columnDefs: [
                    {
                        // Name
                        targets: 0,
                        render: function(data, type, full, meta) {
                            return data ? data : 'N/A';
                        }
                    },
                    {
                        // Invoice No
                        targets: 1,
                        render: function(data, type, full, meta) {
                            return data; // HTML content from backend
                        },
                        addClass: 'text-center'
                    },
                    {
                        // Transaction Date
                        targets: 2,
                        render: function(data, type, full, meta) {
                            return data ? data : '-';
                        },
                        addClass: 'text-center'
                    },
                    {
                        // Service
                        targets: 3,
                        render: function(data, type, full, meta) {
                            return data ? data : '-';
                        }
                    },
                    {
                        // Visa Expired
                        targets: 4,
                        render: function(data, type, full, meta) {
                            return data ? data : '-';
                        },
                        addClass: 'text-center'
                    },
                    {
                        // Processed at (with color coding and priority)
                        targets: 5,
                        render: function(data, type, full, meta) {
                            if (!data) return '-';
                            
                            let output = '';
                            
                            // Add [PRIORITY] indicator if priority scale is set
                            if (full['priority'] === 'priority') {
                                output += '<span style="color: #298990; font-weight: bold;">[PRIORITY]</span> ';
                            }
                            
                            // Add process_at with color coding
                            const color = full['process_color'] ? full['process_color'] : '';
                            if (color) {
                                output += '<span style="color:' + color + '; font-weight:bold;">' + data + '</span>';
                            } else {
                                output += data;
                            }
                            
                            return output;
                        },
                        addClass: 'text-center'
                    },
                    {
                        // Personal Detail (travel doc and email)
                        targets: 6,
                        render: function(data, type, full, meta) {
                            let sub = '<div class="text-muted small">';
                            if (full['travel_doc']) {
                                sub += full['travel_doc'];
                            }
                            if (full['email']) {
                                sub += (full['travel_doc'] ? ' • ' : '') + full['email'];
                            }
                            sub += '</div>';
                            return sub;
                        }
                    },
                    {
                        // Doc Status
                        targets: 7,
                        render: function(data, type, full, meta) {
                            const status = data ? data.toLowerCase() : 'unchecked';
                            let color = 'secondary';
                            if (status === 'completed') {
                                color = 'success';
                            } else if (status === 'revision') {
                                color = 'warning';
                            }
                            return '<span class="badge bg-label-' + color + '">' + (data ? data.charAt(0).toUpperCase() + data.slice(1).toLowerCase() : 'Unchecked') + '</span>';
                        },
                        addClass: 'text-center'
                    },
                    {
                        // Transaction Status
                        targets: 8,
                        render: function(data, type, full, meta) {
                            const status = data ? data.toLowerCase() : '';
                            let color = 'warning';
                            if (['completed', 'success'].includes(status)) {
                                color = 'success';
                            } else if (['failed', 'rejected'].includes(status)) {
                                color = 'danger';
                            }
                            return '<span class="badge bg-label-' + color + '">' + (data ? data.charAt(0).toUpperCase() + data.slice(1).toLowerCase() : 'Pending') + '</span>';
                        },
                        addClass: 'text-center'
                    },
                    {
                        // Action (Edit button)
                        targets: 9,
                        render: function(data, type, full, meta) {
                            let showUrl = config.editRouteTemplate.replace(':id', data);
                            return '<a href="' + showUrl + '" class="btn btn-icon btn-text-secondary rounded-pill waves-effect item-edit"><i class="icon-base ti tabler-file-arrow-right"></i></a>';
                        },
                        orderable: false,
                        searchable: false,
                        addClass: 'text-center'
                    }
                ],
                order: [[2, 'desc']], // Default sort by Transaction Date
                buttons: [],
                displayLength: 10,
                lengthMenu: [10, 25, 50, 75, 100],
                pagingType: 'full_numbers',
                language: {
                    paginate: {
                        first: '<i class="icon-base ti tabler-chevrons-left icon-sm"></i>',
                        previous: '<i class="icon-base ti tabler-chevron-left icon-sm"></i>',
                        next: '<i class="icon-base ti tabler-chevron-right icon-sm"></i>',
                        last: '<i class="icon-base ti tabler-chevrons-right icon-sm"></i>'
                    }
                },
                drawCallback: function(settings) {
                    if (typeof drawDataTablePagination === 'function') {
                        drawDataTablePagination.call(this, settings);
                    }
                }
            });
        }
    }
})();
