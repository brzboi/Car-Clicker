// ==========================================
// CAR CLICKER - FIX UPGRADE AND INCOME LAYOUT
// ==========================================

const upgradeLayoutFix = document.createElement("style");

upgradeLayoutFix.textContent = `
  /* Proper two-column layout */
  #upgrades,
  #incomeUpgrades {
    display: grid !important;
    grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    gap: 12px !important;
    width: 100% !important;
    align-items: stretch !important;
  }

  /* Individual upgrade cards */
  #upgrades .upgrade,
  #incomeUpgrades .upgrade {
    width: 100% !important;
    min-width: 0 !important;
    min-height: 76px !important;
    display: flex !important;
    flex-direction: row !important;
    justify-content: space-between !important;
    align-items: center !important;
    gap: 12px !important;
    padding: 14px 16px !important;
    margin: 0 !important;
    box-sizing: border-box !important;
    white-space: normal !important;
    text-align: left !important;
    border-radius: 12px !important;
    overflow: hidden !important;
  }

  /* Name and description */
  #upgrades .upgrade > span:first-child,
  #incomeUpgrades .upgrade > span:first-child {
    display: flex !important;
    flex-direction: column !important;
    flex: 1 1 auto !important;
    min-width: 0 !important;
    gap: 6px !important;
    overflow-wrap: anywhere !important;
  }

  #upgrades .upgrade strong,
  #incomeUpgrades .upgrade strong {
    display: block !important;
    font-size: 14px !important;
    line-height: 1.4 !important;
    white-space: normal !important;
  }

  #upgrades .upgrade small,
  #incomeUpgrades .upgrade small {
    display: block !important;
    font-size: 12px !important;
    line-height: 1.4 !important;
    white-space: normal !important;
    opacity: 0.85 !important;
  }

  /* Price */
  #upgrades .upgrade .price,
  #incomeUpgrades .upgrade .price {
    display: block !important;
    flex: 0 0 auto !important;
    font-size: 13px !important;
    font-weight: 900 !important;
    white-space: nowrap !important;
    text-align: right !important;
  }

  /* Disabled upgrades */
  #upgrades .upgrade:disabled,
  #incomeUpgrades .upgrade:disabled {
    opacity: 0.65 !important;
    cursor: not-allowed !important;
  }

  /* Mobile layout */
  @media (max-width: 700px) {
    #upgrades,
    #incomeUpgrades {
      grid-template-columns: 1fr !important;
    }
  }
`;

document.head.appendChild(upgradeLayoutFix);

// ==========================================
// END OF LAYOUT FIX
// ==========================================
