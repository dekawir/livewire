/**
 * Visa Extension Applications DataTable
 * Handles DataTable initialization for visa extension applications
 */

(function() {
    'use strict';

    // Wait for DOM to be ready
    $(document).ready(function() {
        initVisaExtensionDataTable();
    });

    /**
     * Initialize Visa Extension Applications DataTable
     */
    function initVisaExtensionDataTable() {
        // Configuration object that can be passed from Blade
        const config = window.visaExtensionDataTableConfig || {
            ajaxUrl: window.location.href,
            editRouteTemplate: '/visa-applications/:id'
        };

        // Initialize DataTable
        const dt_visa_table = $('#visa-data');

        if (dt_visa_table.length) {
            const dt_visa = dt_visa_table.DataTable({
                processing: true,
                serverSide: true,
                ajax: config.ajaxUrl,
                columns: [
                    { data: 'full_name' },      // Name
                    { data: 'inv_number' },     // Invoice No
                    { data: 'trx_date' },       // Transaction Date
                    { data: 'service_name' },   // Service
                    { data: 'visa_expired_at' },// Visa Expired
                    { data: 'process_at' },     // Processed At
                    { data: '_id' }             // Option
                ],
                columnDefs: [
                    {
                        // Name (with travel doc and email)
                        targets: 0,
                        render: function(data, type, full, meta) {
                            let output = '<div><strong>' + (data ? data : 'N/A') + '</strong></div>';
                            let sub = '<div class="text-muted small">';
                            if (full['travel_doc']) {
                                sub += full['travel_doc'];
                            }
                            sub += '</div>';
                            return output + sub;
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
                        // Processed At (with color coding and priority indicator)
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
                        // Option (Edit button with dropdown)
                        targets: 6,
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
