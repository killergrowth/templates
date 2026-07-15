// ToggleFunction

const DOCUMENTATION = function() {

    const DefaultFunction = {

        navbarMobileCollapsible: () => {
            let navbarToggle = document.querySelector('.navbar-toggle');

            navbarToggle.addEventListener('click', function() {

                let _getBody = document.body;

                if (_getBody.classList.contains('docs-sidebar-open')) {
                    _getBody.classList.remove('docs-sidebar-open');
                } else {
                    _getBody.classList.add('docs-sidebar-open');
                }
                
            })
        },

        navbarMobileOverlay: () => {
            let docsSidebarOverlay = document.querySelector('.docs-sidebar-overlay');

            docsSidebarOverlay.addEventListener('click', function() {

                let _getBody = document.body;
                
                _getBody.classList.remove('docs-sidebar-open');
                
            })
        },

        sidebarScrollbar: () => {
            const ps = new PerfectScrollbar('.ds-container', {
                wheelSpeed:.5,
                swipeEasing:!0,
                minScrollbarLength:40,
                maxScrollbarLength:300,
                suppressScrollX : true
            });
        },

        copyClipBoard: () => {
            new ClipboardJS('.jsclipboard');
        },


        _get: () => {
            let _getSession = sessionStorage;
            let _get_Body = document.body;

            // Dark Layout

            let _getSession_LayoutDark = _getSession.getItem('_LayoutDark');
            let _convertToParse_LayoutDark = JSON.parse(_getSession_LayoutDark);

            // Monochrome

            let _getSession_LayoutMonochrome = _getSession.getItem('_LayoutMonochrome');
            let _convertToParse_LayoutMonochrome = JSON.parse(_getSession_LayoutMonochrome);


            if (_convertToParse_LayoutDark) {
                _get_Body.classList.add('dark');
            } else {
                _get_Body.classList.remove('dark');
            }



            if (_convertToParse_LayoutMonochrome) {
                _get_Body.classList.add('layout-theme-monochrome');
            } else {
                _get_Body.classList.remove('layout-theme-monochrome');
            }
        }
        

    }
    

    return {
        init: () => {
            DefaultFunction.copyClipBoard();
            DefaultFunction.navbarMobileCollapsible();
            DefaultFunction.navbarMobileOverlay();
            DefaultFunction.sidebarScrollbar();
            DefaultFunction._get();
        }
    }    
    
}();


DOCUMENTATION.init();