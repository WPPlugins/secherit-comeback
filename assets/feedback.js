( function () {
    'use strict';
    function init() {
    var cfg = window.ComebackFeedback;
    var dialog = document.getElementById( 'comeback-feedback' );
    if ( ! cfg || ! dialog || typeof dialog.showModal !== 'function' ) { return; }

    var row = null;
    document.querySelectorAll( 'tr[data-plugin]' ).forEach( function ( tr ) {
        if ( tr.getAttribute( 'data-plugin' ) === cfg.plugin ) { row = tr; }
    } );
    var link = row && row.querySelector( '.deactivate a' );
    if ( ! link ) { return; }

    var form = dialog.querySelector( 'form' );
    var details = dialog.querySelector( '.sp-fb__details' );
    var textarea = dialog.querySelector( '#cb-fb-details' );
    var send = dialog.querySelector( '.sp-fb__send' );
    var skip = dialog.querySelector( '.sp-fb__skip' );
    var cancel = dialog.querySelector( '.sp-fb__cancel' );
    var busy = false;

    function deactivate() { window.location.href = link.href; }

    link.addEventListener( 'click', function ( event ) {
        event.preventDefault();
        dialog.showModal();
    } );

    form.addEventListener( 'change', function ( event ) {
        if ( event.target.name !== 'reason' ) { return; }
        details.hidden = false;
        textarea.placeholder = event.target.getAttribute( 'data-placeholder' ) || '';
        send.disabled = false;
    } );

    cancel.addEventListener( 'click', function () { if ( ! busy ) { dialog.close(); } } );
    dialog.addEventListener( 'cancel', function ( event ) { if ( busy ) { event.preventDefault(); } } );
    skip.addEventListener( 'click', function () { if ( ! busy ) { deactivate(); } } );

    send.addEventListener( 'click', function () {
        var reason = form.querySelector( 'input[name="reason"]:checked' );
        if ( busy || ! reason ) { return; }
        busy = true;
        send.disabled = skip.disabled = true;
        send.textContent = cfg.sending;

        var body = new FormData();
        body.append( 'action', cfg.action );
        body.append( '_ajax_nonce', cfg.nonce );
        body.append( 'reason', reason.value );
        body.append( 'details', textarea.value );

        // Never block deactivation for more than a few seconds.
        var controller = typeof AbortController === 'function' ? new AbortController() : null;
        var timer = setTimeout( function () { if ( controller ) { controller.abort(); } deactivate(); }, 6000 );
        fetch( cfg.ajaxUrl, { method: 'POST', body: body, credentials: 'same-origin', signal: controller ? controller.signal : undefined } )
            .catch( function () {} )
            .then( function () { clearTimeout( timer ); deactivate(); } );
    } );
    }
    if ( document.readyState === 'loading' ) { document.addEventListener( 'DOMContentLoaded', init ); } else { init(); }
} )();
