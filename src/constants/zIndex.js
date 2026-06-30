// Z-Index Scale for consistent layering across the application
// Follow this hierarchy for all modals, dropdowns, and overlays

export const ZINDEX = {
  // Base layers
  BASE: 0,
  DROPDOWN: 10,
  STICKY: 20,
  FIXED: 30,

  // Navigation
  NAVBAR: 40,
  SIDEBAR: 40,

  // Modals and Overlays
  MODAL_BACKDROP: 50,
  MODAL: 50,
  MENU_MODAL: 50,
  DROPDOWN_MODAL: 50,

  // Tooltips and Popovers
  TOOLTIP: 60,
  POPOVER: 60,

  // Notifications (highest priority)
  NOTIFICATION: 100,
  TOAST: 100
};

export default ZINDEX;
