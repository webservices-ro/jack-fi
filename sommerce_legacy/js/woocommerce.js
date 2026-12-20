jQuery( document ).ready( function( $ ) {

    if ( window.innerWidth <= 980 ) {
        $( '.woocommerce-ordering select option[value="menu_order"]' ).text( 'Sortare implicită' );
    }

    // Quantity buttons
    var add_quantity_button = function () {
        $( 'div.quantity:not(.buttons_added), td.quantity:not(.buttons_added)' ).addClass( 'buttons_added' ).append( '<input type="button" value="+" class="plus" />' ).prepend( '<input type="button" value="-" class="minus" />' );
    }
    //fix woocommerce composite
    $( document ).on( 'wc-composite-ui-updated qv_loader_stop cart_page_refreshed wc_fragments_refreshed applied_coupon update_shipping_method removed_coupon updated_wc_div', add_quantity_button);

    add_quantity_button();


    // Target quantity inputs on product pages
    $( 'input.qty:not(.product-quantity input.qty)' ).each( function() {
        var min = parseFloat( $( this ).attr( 'min' ) );

        if ( min && min > 0 && parseFloat( $( this ).val() ) < min ) {
            $( this ).val( min );
        }
    });

    $( document ).on( 'click', '.plus, .minus', function() {

        // Get values
        var $qty		= $( this ).closest( '.quantity' ).find( '.qty' ),
            currentVal	= parseFloat( $qty.val() ),
            max			= parseFloat( $qty.attr( 'max' ) ),
            min			= parseFloat( $qty.attr( 'min' ) ),
            step		= $qty.attr( 'step' );

        // Format values
        if ( ! currentVal || currentVal === '' || currentVal === 'NaN' ) currentVal = 0;
        if ( max === '' || max === 'NaN' ) max = '';
        if ( min === '' || min === 'NaN' ) min = 0;
        if ( step === 'any' || step === '' || step === undefined || parseFloat( step ) === 'NaN' ) step = 1;

        // Change the value
        if ( $( this ).is( '.plus' ) ) {

            if ( max && ( max == currentVal || currentVal > max ) ) {
                $qty.val( max );
            } else {
                $qty.val( currentVal + parseFloat( step ) );
            }

        } else {

            if ( min && ( min == currentVal || currentVal < min ) ) {
                $qty.val( min );
            } else if ( currentVal > 0 ) {
                $qty.val( currentVal - parseFloat( step ) );
            }

        }

        // Trigger change event
        $qty.trigger( 'change' );
    });

    // Filter the shop asynchronously while retaining normal links as a fallback.
    var ajaxShopFilter = function ( url, pushState ) {
        var $content = $( '#content' ),
            $sidebar = $( '#sidebar.shop' );

        if ( ! $content.length || ! $sidebar.length ) {
            window.location.href = url;
            return;
        }

        $content.add( $sidebar ).addClass( 'sommerce-filter-loading' );
        fetch( url, { headers: { 'X-Requested-With': 'XMLHttpRequest' } } )
            .then( function ( response ) {
                if ( ! response.ok ) throw new Error( 'Filter request failed' );
                return response.text();
            } )
            .then( function ( html ) {
                var documentFromResponse = new DOMParser().parseFromString( html, 'text/html' ),
                    nextContent = documentFromResponse.querySelector( '#content' ),
                    nextSidebar = documentFromResponse.querySelector( '#sidebar.shop' );

                if ( ! nextContent || ! nextSidebar ) throw new Error( 'Filter response is incomplete' );
                $content.replaceWith( nextContent );
                $sidebar.replaceWith( nextSidebar );
                if ( ! $( '#sidebar.shop .sommerce-mobile-filter-close' ).length ) {
                    $( '<button/>', { class: 'sommerce-mobile-filter-close', type: 'button', text: '×', 'aria-label': 'Închide filtrele' } ).prependTo( '#sidebar.shop' );
                }
                $( document.body ).trigger( 'init_price_filter' );
                if ( pushState ) window.history.pushState( {}, '', url );
                window.scrollTo( { top: 0, behavior: 'smooth' } );
            } )
            .catch( function () { window.location.href = url; } )
            .finally( function () {
                $( '#content, #sidebar.shop' ).removeClass( 'sommerce-filter-loading' );
            } );
    };

    if ( $( '#sidebar' ).length && ! $( '#sommerce-mobile-filter-toggle' ).length ) {
        $( '<button/>', {
            id: 'sommerce-mobile-filter-toggle',
            class: 'sommerce-mobile-filter-toggle',
            type: 'button',
            text: 'Filtrează'
        } ).insertBefore( '#content' );
        $( '<button/>', {
            class: 'sommerce-mobile-filter-close',
            type: 'button',
            text: '×',
            'aria-label': 'Închide filtrele'
        } ).prependTo( '#sidebar' );
        $( document ).on( 'click', '#sommerce-mobile-filter-toggle', function () {
            var sidebar = document.getElementById( 'sidebar' );
            if ( sidebar ) sidebar.classList.add( 'sommerce-mobile-filter-open' );
            $( 'body' ).addClass( 'sommerce-mobile-filter-lock' );
        } );
        document.addEventListener( 'click', function ( event ) {
            var toggle = event.target.closest && event.target.closest( '#sommerce-mobile-filter-toggle' );
            if ( ! toggle ) return;
            var sidebar = document.getElementById( 'sidebar' );
            if ( sidebar ) sidebar.classList.add( 'sommerce-mobile-filter-open' );
            document.body.classList.add( 'sommerce-mobile-filter-lock' );
        }, true );
        $( document ).on( 'click', '.sommerce-mobile-filter-close', function () {
            $( '#sidebar' ).removeClass( 'sommerce-mobile-filter-open' );
            $( 'body' ).removeClass( 'sommerce-mobile-filter-lock' );
        } );
    }

    $( document ).on( 'click', '#sidebar.shop a[href*="filter_"], #sidebar.shop a[href*="min_price="], #sidebar.shop a[href*="max_price="]', function ( event ) {
        event.preventDefault();
        ajaxShopFilter( this.href, true );
    } );

    $( document ).on( 'submit', '#sidebar.shop form', function ( event ) {
        var form = this,
            hasPriceFields = form.querySelector( '[name="min_price"], [name="max_price"]' );
        if ( ! hasPriceFields ) return;
        event.preventDefault();
        var url = new URL( window.location.href );
        new FormData( form ).forEach( function ( value, key ) {
            if ( value ) url.searchParams.set( key, value );
            else url.searchParams.delete( key );
        } );
        ajaxShopFilter( url.toString(), true );
    } );

    window.addEventListener( 'popstate', function () { ajaxShopFilter( window.location.href, false ); } );

});
