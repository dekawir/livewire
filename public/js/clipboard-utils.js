/**
 * Clipboard Utilities
 * Handles copy to clipboard functionality for elements with specific classes
 */

(function() {
    'use strict';

    // Wait for DOM to be ready
    document.addEventListener('DOMContentLoaded', function() {
        initClipboardCopy();
    });

    /**
     * Initialize clipboard copy functionality
     * lsitens for clicks on elements with .tabler-copy class
     */
    function initClipboardCopy() {
        // Use event delegation for dynamic content
        document.body.addEventListener('click', function(e) {
            // Check if clicked element or its parent is the copy icon
            const target = e.target.closest('.tabler-copy');
            
            if (target && target.classList.contains('cursor-pointer')) {
                // Find text to copy
                // Strategy 1: Previous sibling text content
                // Strategy 2: Parent's text content (excluding the icon itself)
                
                let textToCopy = '';
                const parent = target.parentElement;
                
                if (parent) {
                    // Clone parent to remove the icon from text content
                    const clone = parent.cloneNode(true);
                    const iconInClone = clone.querySelector('.tabler-copy');
                    if (iconInClone) {
                        iconInClone.remove();
                    }
                    textToCopy = clone.textContent.trim();
                }
                
                if (textToCopy) {
                    copyToClipboard(textToCopy, target);
                }
            }
        });
    }

    /**
     * Copy text to clipboard and show feedback
     * @param {string} text - Text to copy
     * @param {HTMLElement} triggerElement - The element that triggered the copy
     */
    function copyToClipboard(text, triggerElement) {
        if (!navigator.clipboard) {
            // Fallback for older browsers
            fallbackCopyTextToClipboard(text, triggerElement);
            return;
        }

        navigator.clipboard.writeText(text).then(function() {
            showCopyFeedback(triggerElement, true);
        }, function(err) {
            console.error('Could not copy text: ', err);
            showCopyFeedback(triggerElement, false);
        });
    }

    /**
     * Fallback for older browsers
     */
    function fallbackCopyTextToClipboard(text, triggerElement) {
        const textArea = document.createElement("textarea");
        textArea.value = text;
        
        // Ensure it's not visible but part of DOM
        textArea.style.top = "0";
        textArea.style.left = "0";
        textArea.style.position = "fixed";

        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();

        try {
            const successful = document.execCommand('copy');
            showCopyFeedback(triggerElement, successful);
        } catch (err) {
            console.error('Fallback: Oops, unable to copy', err);
            showCopyFeedback(triggerElement, false);
        }

        document.body.removeChild(textArea);
    }

    /**
     * Show visual feedback (tooltip or icon change)
     */
    function showCopyFeedback(element, success) {
        // Visual feedback: change icon temporarily
        if (success) {
            const originalClasses = element.className;
            
            // Change to checkmark
            element.classList.remove('tabler-copy');
            element.classList.add('tabler-check', 'text-success');
            
            // Revert after 2 seconds
            setTimeout(function() {
                element.className = originalClasses;
            }, 2000);
            
            // Optional: Show toast if bootstrap toast is available
            showToast('Copied to clipboard!');
        }
    }

    /**
     * Show toast notification
     */
    function showToast(message) {
        const toastEl = document.getElementById('clipboardToast');
        if (toastEl && window.bootstrap) {
            // Update message if needed (currently static in HTML)
            // const toastBody = toastEl.querySelector('.toast-body');
            // if (toastBody) toastBody.textContent = message;

            const toast = new bootstrap.Toast(toastEl);
            toast.show();
        }
    }
})();
