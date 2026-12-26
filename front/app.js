const views = {
  dashboard: {label:"Vue d'ensemble", kicker:"TABLEAU DE BORD", title:"Bonjour, <em>voici votre activité.</em>", description:"Indicateurs calculés depuis les données de votre entreprise.", action:"", html:`<div class="dashboard-grid"><article class="stat-card"><span class="stat-label">Produits actifs</span><div class="stat-value" id="dash-products">—</div></article><article class="stat-card"><span class="stat-label">Stock disponible par unité</span><div class="stat-value" id="dash-quantity">—</div></article><article class="stat-card"><span class="stat-label">Alertes de stock</span><div class="stat-value" id="dash-alerts">—</div></article><article class="stat-card"><span class="stat-label">Ventes enregistrées</span><div class="stat-value" id="dash-sales">—</div></article></div><section class="panel release-notes-panel"><div class="release-notes-heading"><div><p class="kicker">NOUVEAUTÉS</p><h2>Les dernières améliorations</h2><p class="panel-subtitle">Des outils conçus pour rendre votre gestion plus claire et plus fiable.</p></div></div><div class="release-notes-grid"><article class="release-note"><span class="release-note-icon" aria-hidden="true">▤</span><div><h3>Rapports complets</h3><p>Les impressions et exports reprennent toutes les données filtrées, indépendamment du nombre de lignes affiché à l’écran.</p></div></article><article class="release-note"><span class="release-note-icon" aria-hidden="true">⇅</span><div><h3>Totaux mieux séparés</h3><p>Les entrées et sorties de stock disposent de totaux distincts en quantité et en valeur.</p></div></article><article class="release-note"><span class="release-note-icon" aria-hidden="true">▧</span><div><h3>Impression optimisée</h3><p>Les rapports s’adaptent à leur largeur et utilisent le format paysage lorsqu’ils contiennent davantage de colonnes.</p></div></article></div></section><section class="panel table-panel"><div class="panel-header"><div><h2>Stock sous le seuil minimum</h2></div></div><div style="overflow:auto"><table class="data-table"><thead><tr><th>Produit</th><th>Succursale</th><th>Quantité</th><th>Seuil</th></tr></thead><tbody id="dash-low-stock"><tr><td colspan="4">Chargement…</td></tr></tbody></table></div></section>`},
  stock: {label:"Stock", kicker:"GESTION DES ARTICLES", title:"Votre stock, <em>toujours maîtrisé.</em>", description:"Suivez les niveaux et les alertes de vos produits.", action:"+ Créer un produit", html:`<section class="panel"><div class="filter-bar"><input class="search-field" id="stock-search" placeholder="Rechercher un article ou une référence"><select class="select-field" id="stock-branch"><option value="">Toutes les succursales</option></select><button class="text-button" data-create-category>+ Créer une catégorie</button><button type="button" class="unit-admin-button" data-create-unit hidden aria-label="G&eacute;rer les unit&eacute;s de mesure"><span class="unit-admin-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="M4 7.5 7.5 4l12.5 12.5-3.5 3.5L4 7.5Z"/><path d="m8 8 2-2m1 5 2-2m1 5 2-2m1 5 2-2"/></svg></span><span class="unit-admin-copy"><strong>G&eacute;rer les unit&eacute;s</strong><small>Unit&eacute;s et symboles</small></span><span class="unit-admin-arrow" aria-hidden="true">&#8250;</span></button><button class="text-button" data-toggle-categories>Gérer les catégories</button></div><div class="panel-header"><div><h2>Catalogue produits</h2><p class="panel-subtitle" id="stock-count">Chargement…</p></div></div><div style="overflow:auto"><table class="data-table"><thead><tr><th>Référence</th><th>Produit</th><th>Catégorie</th><th>Prix vente</th><th>Unité</th><th>Stock</th><th>Seuil</th><th>État</th><th>Actions</th></tr></thead><tbody id="stock-rows"><tr><td colspan="9">Chargement…</td></tr></tbody></table></div></section><section class="panel" id="category-admin-panel" hidden><div class="panel-header"><div><h2>Catégories de produits</h2><p class="panel-subtitle">Modifiez ou supprimez les catégories de votre entreprise.</p></div></div><div style="overflow:auto"><table class="data-table"><thead><tr><th>Catégorie</th><th>Description</th><th>Actions</th></tr></thead><tbody id="category-rows"></tbody></table></div></section>`},
  sales: {label:"Ventes", kicker:"ACTIVITÉ COMMERCIALE", title:"Vos <em>ventes.</em>", description:"Créez des factures avec produits et services, remises et suivi des lots.", action:"+ Nouvelle vente", html:`<section class="panel"><div class="panel-header sales-panel-heading"><div><p class="panel-subtitle" id="sales-count">Chargement…</p></div><button type="button" class="text-button" data-print-selected-sales hidden>Imprimer les factures sélectionnées</button></div><div style="overflow:auto"><table class="data-table"><thead><tr><th>Facture</th><th>Client</th><th>Succursale</th><th>Caissier</th><th>Date</th><th>Articles</th><th>Total</th><th>Payé</th><th>Statut</th><th>Actions</th></tr></thead><tbody id="sales-rows"><tr><td colspan="10">Chargement…</td></tr></tbody></table></div></section>`},
  cash: {label:"Caisse", kicker:"TRÉSORERIE", title:"Vos <em>caisses.</em>", description:"Ouvrez, suivez et clôturez les caisses de vos succursales.", action:"＋ Ouvrir une caisse", html:`<section class="panel"><div class="panel-header"><div><h2>Caisses</h2></div><div class="cash-manual-actions"><button type="button" class="cash-action-button cash-action-in" data-cash-transfer-open>⇄ Convertir entre caisses</button><button type="button" class="cash-action-button cash-action-in" data-cash-movement-open="ENTREE"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14m-7-7h14"/></svg><span>Entrée manuelle</span></button><button type="button" class="cash-action-button cash-action-out" data-cash-movement-open="SORTIE"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14"/></svg><span>Sortie manuelle</span></button></div></div><div style="overflow:auto"><table class="data-table"><thead><tr><th>Caisse</th><th>Succursale</th><th>Monnaie / mode</th><th>Ouverture</th><th>Solde initial</th><th>Solde courant</th><th>Solde clôturé</th><th>Statut</th><th>Actions</th></tr></thead><tbody id="cash-rows"><tr><td colspan="9">Chargement…</td></tr></tbody></table></div></section><section class="panel table-panel"><div class="panel-header"><div><h2>Journal de caisse</h2><p class="panel-subtitle">Encaissements de vente, entrées et sorties</p></div><button type="button" class="text-button" data-print-selected-cash hidden>Imprimer les pièces sélectionnées</button></div><div style="overflow:auto"><table class="data-table"><thead><tr><th>Sélection</th><th>Date</th><th>Caisse</th><th>Type</th><th>Mode</th><th>Motif</th><th>Référence</th><th>Montant</th></tr></thead><tbody id="cash-movement-rows"><tr><td colspan="8">Chargement…</td></tr></tbody></table></div></section><section class="panel"><div class="panel-header"><div><h2>Paiements Mobile Money et Banque</h2><p class="panel-subtitle">Règlements Mobile Money et banque enregistrés dans leurs caisses ouvertes.</p></div></div><div style="overflow:auto"><table class="data-table"><thead><tr><th>Date</th><th>Opération</th><th>Document</th><th>Client / fournisseur</th><th>Succursale</th><th>Mode</th><th>Réf. transaction</th><th>Montant</th></tr></thead><tbody id="external-payment-rows"><tr><td colspan="8">Chargement…</td></tr></tbody></table></div></section>`},
  accounting: {label:"Comptabilité", kicker:"COMPTABILITÉ SYSCOHADA", title:"Vos <em>états financiers.</em>", description:"Consultez les états à partir des écritures comptables validées.", action:"", html:`<section class="panel"><div class="panel-header"><div><h2>Générer un état</h2><p class="panel-subtitle">Les montants sont toujours présentés par monnaie.</p></div><div><button type="button" class="primary-button" data-account-entry-open>Nouvelle écriture</button> <button type="button" class="text-button" data-account-create-open>Créer un compte</button></div></div><div class="filter-bar"><label>État<select id="accounting-report-type"><option value="bilan">Bilan</option><option value="resultat">Compte de résultat</option><option value="flux-tresorerie">Tableau de flux de trésorerie</option><option value="balance">Balance générale</option><option value="journal">Journal</option><option value="grand-livre">Grand livre</option><option value="annexes">États annexes</option></select></label><label>Du<input id="accounting-from" type="date" required></label><label>Au<input id="accounting-to" type="date" required></label><label>Monnaie<select id="accounting-currency" required></select></label><label id="accounting-account-filter" hidden>Compte<select id="accounting-account"><option value="">Sélectionner un compte</option></select></label><button type="button" class="primary-button" data-account-report-load>Générer</button><button type="button" class="text-button" data-account-report-print disabled>Imprimer le rapport choisi</button></div></section><section class="panel" id="accounting-report-panel"><div class="panel-header"><div><h2 id="accounting-report-title">État financier</h2><p class="panel-subtitle" id="accounting-report-meta">Sélectionnez une période, une monnaie et un état.</p></div></div><div id="accounting-report-result"><p class="empty-note">Aucun état généré.</p></div></section><section class="panel"><div class="panel-header"><div><h2>Journal comptable</h2><p class="panel-subtitle">Écritures validées sur la période et dans la monnaie choisies.</p></div></div><div style="overflow:auto"><table class="data-table"><thead><tr><th>Date</th><th>Journal</th><th>Référence</th><th>Libellé</th><th>Lignes</th><th>Total débit</th><th>Total crédit</th></tr></thead><tbody id="accounting-entry-rows"><tr><td colspan="7">Chargement…</td></tr></tbody></table></div></section><section class="panel"><div class="panel-header"><div><h2>Plan comptable</h2><p class="panel-subtitle">Comptes de l’entreprise; les comptes système ne peuvent pas être désactivés.</p></div></div><div style="overflow:auto"><table class="data-table"><thead><tr><th>Compte</th><th>Intitulé</th><th>Classe</th><th>Nature</th><th>Compte parent</th><th>Statut</th><th>Action</th></tr></thead><tbody id="accounting-account-rows"><tr><td colspan="7">Chargement…</td></tr></tbody></table></div></section>`},
  users: {label:"Utilisateurs et rôles", kicker:"GESTION DES ACCÈS", title:"Les bonnes personnes, <em>les bons accès.</em>", description:"Gérez les comptes utilisateurs et leurs droits d’accès.", action:"+ Ajouter un utilisateur", html:`<div class="view-layout"><section class="panel"><div class="panel-header"><div><h2>Utilisateurs</h2><p class="panel-subtitle">Comptes enregistrés dans votre entreprise</p></div></div><div style="overflow:auto"><table class="data-table"><thead><tr><th>Nom complet</th><th>Nom d’utilisateur</th><th>Adresse électronique</th><th>Rôle</th><th>Succursale</th><th>Statut</th><th>Actions</th></tr></thead><tbody id="user-rows"><tr><td colspan="7">Chargement des utilisateurs…</td></tr></tbody></table></div></section><aside class="panel"><h2>Rôles et autorisations</h2><div id="role-list"><p class="empty-note">Chargement des rôles…</p></div><button class="primary-button role-create-action" data-create-role style="width:100%;margin-top:17px"><span aria-hidden="true">+</span> Créer un rôle</button></aside></div>`},
  branches: {label:"Succursales", kicker:"ADMINISTRATION", title:"Vos <em>succursales.</em>", description:"Succursales enregistrées dans la base de données.", action:"+ Créer une succursale", html:`<section class="panel"><div style="overflow:auto"><table class="data-table"><thead><tr><th>Nom</th><th>Code</th><th>Succursale mère</th><th>Adresse</th><th>Téléphone</th><th>Actions</th></tr></thead><tbody id="branch-rows"><tr><td colspan="6">Chargement…</td></tr></tbody></table></div></section>`},
  clients: {label:"Clients", kicker:"RELATION CLIENT", title:"Vos <em>clients.</em>", description:"Clients enregistrés dans la base de données.", action:"+ Ajouter un client", html:`<section class="panel"><div style="overflow:auto"><table class="data-table"><thead><tr><th>Nom</th><th>Adresse électronique</th><th>Téléphone</th><th>Adresse</th><th>Actions</th></tr></thead><tbody id="client-rows"><tr><td colspan="5">Chargement…</td></tr></tbody></table></div></section>`},
  requests: {label:"Demandes reçues", kicker:"ADMINISTRATION", title:"Demandes reçues", description:"Examinez et traitez les demandes transmises à votre entreprise.", action:"", html:`<section class="panel" data-accounting-cancellation-inbox hidden><div class="panel-header"><div><h2>Demandes d’annulation comptable</h2><p class="panel-subtitle">Une écriture reste active jusqu’à votre approbation.</p></div></div><div style="overflow:auto"><table class="data-table"><thead><tr><th>Date</th><th>Écriture</th><th>Demandeur</th><th>Motif</th><th>Décision</th></tr></thead><tbody id="accounting-cancellation-rows"><tr><td colspan="5">Chargement des demandes…</td></tr></tbody></table></div></section><section class="panel" data-cash-cancellation-inbox hidden><div class="panel-header"><div><h2>Demandes d’annulation de caisse</h2><p class="panel-subtitle">L’opération est compensée seulement après votre approbation.</p></div></div><div style="overflow:auto"><table class="data-table"><thead><tr><th>Date</th><th>Caisse</th><th>Opération</th><th>Demandeur</th><th>Motif</th><th>Décision</th></tr></thead><tbody id="cash-cancellation-rows"><tr><td colspan="6">Chargement des demandes…</td></tr></tbody></table></div></section><p class="empty-note" data-no-company-requests hidden>Aucune demande reçue.</p>`},
  "branch-dashboard": {label:"Vue de la succursale", kicker:"ESPACE SUCCURSALE", title:"Activité de la <em>succursale.</em>", description:"Indicateurs calculés à partir du stock.", action:"", html:`<div class="dashboard-grid"><article class="stat-card"><span class="stat-label">Produits en stock</span><div class="stat-value" id="branch-product-count">—</div></article><article class="stat-card"><span class="stat-label">Stock disponible par unité</span><div class="stat-value" id="branch-quantity">—</div></article><article class="stat-card"><span class="stat-label">Alertes de seuil</span><div class="stat-value" id="branch-alerts">—</div></article></div>`},
  settings: {label:"Paramètres", kicker:"CONFIGURATION", title:"Votre <em>entreprise.</em>", description:"Modifiez votre profil et votre mot de passe.", action:"", html:`<div class="view-layout"><section class="panel"><h2>Mon profil</h2><p class="panel-subtitle">Entreprise : <strong data-settings-company>—</strong> · Rôle : <strong data-settings-role>—</strong></p><form id="profile-form" class="entity-form" style="margin-top:18px"><label>Nom complet<input name="full_name" data-profile-full-name required></label><label>Nom utilisateur<input name="username" data-profile-username></label><label class="full">Adresse email<input name="email" type="email" data-profile-email required></label><div class="entity-modal-actions full"><button class="modal-submit">Enregistrer le profil</button></div></form></section><section class="panel" id="company-profile-panel" hidden><h2>Profil de l’entreprise</h2><p class="panel-subtitle">Ces informations et images apparaîtront sur les rapports et les bons de l’entreprise et de ses succursales.</p><form id="company-profile-form" class="entity-form company-profile-form" enctype="multipart/form-data"><label>Nom de l’entreprise<input name="name" data-company-name required maxlength="100"></label><label>Adresse électronique<input name="email" type="email" data-company-email maxlength="100"></label><label>Téléphone<input name="phone" data-company-phone maxlength="20"></label><label class="full">Adresse<textarea name="address" data-company-address></textarea></label><label>RCCM<input name="rccm" data-company-rccm maxlength="100"></label><label>Boîte postale (BP)<input name="boite_postale" data-company-bp maxlength="100"></label><div class="company-image-field"><label>Logo de l’entreprise<input type="file" name="logo" accept="image/*" data-company-logo-file><small>Format image accepté, 8 Mo maximum.</small></label><img class="company-image-preview" data-company-logo-preview alt="Logo de l’entreprise" hidden><label class="company-remove-image"><input type="checkbox" name="remove_logo" value="1"> Supprimer le logo actuel</label></div><div class="company-image-field"><label>Sceau / cachet<input type="file" name="cachet" accept="image/png" data-company-stamp-file><small>PNG uniquement, 8 Mo maximum.</small></label><img class="company-image-preview company-stamp-preview" data-company-stamp-preview alt="Cachet de l’entreprise" hidden><label class="company-remove-image"><input type="checkbox" name="remove_cachet" value="1"> Supprimer le cachet actuel</label></div><div class="entity-modal-actions full"><button class="modal-submit">Enregistrer le profil entreprise</button></div></form></section><section class="panel"><h2>Modifier mon mot de passe</h2><p class="panel-subtitle">Le nouveau mot de passe doit contenir au moins 4 caractères.</p><form id="password-form" class="entity-form" style="margin-top:18px"><label class="full">Mot de passe actuel<input name="current_password" type="password" autocomplete="current-password" required></label><label>Nouveau mot de passe<input name="new_password" type="password" minlength="4" autocomplete="new-password" required></label><label>Confirmer le nouveau mot de passe<input name="confirm_password" type="password" minlength="4" autocomplete="new-password" required></label><div class="entity-modal-actions full"><button class="modal-submit">Modifier le mot de passe</button></div></form></section></div>`},
  procurement: {label:"Approvisionnements", kicker:"ACHATS", title:"Vos <em>approvisionnements.</em>", description:"Enregistrez les entrées et sorties de stock fournisseur.", action:"+ Nouvel approvisionnement", html:`<div class="dashboard-grid procurement-summary"><article class="stat-card"><span class="stat-label">Quantités entrées (validées)</span><div class="stat-value" id="purchase-total-in">0</div></article><article class="stat-card"><span class="stat-label">Quantités sorties (validées)</span><div class="stat-value" id="purchase-total-out">0</div></article><article class="stat-card"><span class="stat-label">Solde net</span><div class="stat-value" id="purchase-balance">0</div></article></div><section class="panel"><div class="panel-header"><div><h2>Approvisionnements enregistr&eacute;s</h2><p class="panel-subtitle">Les propositions transmises depuis les risques apparaissent ici en attente. Vérifiez la quantité reçue, le coût d’entrée et la date d’expiration avant leur entrée en stock.</p></div><button type="button" class="movement-report-button" data-stock-movement-report>Fiche de stock</button></div><div style="overflow:auto"><table class="data-table"><thead><tr><th>Référence</th><th>Produit / fournisseur</th><th>Date</th><th>Quantité attendue</th><th>Quantité sortie</th><th>Quantité entrée</th><th>Solde du lot</th><th>Total</th><th>Statut</th><th>Bon</th></tr></thead><tbody id="purchase-rows"><tr><td colspan="10">Chargement…</td></tr></tbody></table></div></section>`},
  "client-order": {label:"Portail client", kicker:"ESPACE CLIENT", title:"Portail client", description:"Les commandes clients ne sont pas définies dans le schéma actuel.", action:"", html:`<p class="empty-note">Aucune donnée n’est disponible pour ce module.</p>`}
};
views.dashboard.html = `
  <div class="dashboard-grid dashboard-stat-grid">
    <article class="stat-card dashboard-stat-card" data-dash-stock-metric><div class="dashboard-stat-top"><span class="stat-label">Produits actifs</span><span class="dashboard-stat-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Z"/><path d="m4.5 7.8 7.5 4.3 7.5-4.3M12 12v9"/></svg></span></div><div class="stat-value" id="dash-products">—</div><span class="dashboard-stat-caption">Références dans le catalogue</span></article>
    <article class="stat-card dashboard-stat-card" data-dash-stock-metric><div class="dashboard-stat-top"><span class="stat-label">Stock disponible</span><span class="dashboard-stat-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="M4 19V9l8-5 8 5v10h-6v-6h-4v6H4Z"/><path d="M8 10h.01M12 10h.01M16 10h.01"/></svg></span></div><div class="stat-value" id="dash-quantity">—</div><span class="dashboard-stat-caption">Quantités par unité</span></article>
    <article class="stat-card dashboard-stat-card" data-dash-stock-metric><div class="dashboard-stat-top"><span class="stat-label">Alertes de stock</span><span class="dashboard-stat-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="M12 3 22 20H2L12 3Z"/><path d="M12 9v5m0 3h.01"/></svg></span></div><div class="stat-value" id="dash-alerts">—</div><span class="dashboard-stat-caption">Articles sous le seuil minimum</span></article>
    <article class="stat-card dashboard-stat-card" data-dash-sales-metric><div class="dashboard-stat-top"><span class="stat-label">Ventes enregistrées</span><span class="dashboard-stat-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d="M4 19V5m0 14h16M7 15l4-4 3 2 6-7"/><path d="M16 6h4v4"/></svg></span></div><div class="stat-value" id="dash-sales">—</div><span class="dashboard-stat-caption">Factures dans l’entreprise</span></article>
  </div>
  <div class="dashboard-insights">
    <section class="panel dashboard-chart-panel"><div class="panel-header"><div><h2>Produits les plus vendus</h2><p class="panel-subtitle">Quantités vendues sur les 30 derniers jours.</p></div><span class="dashboard-panel-icon" aria-hidden="true">↗</span></div><div id="sales-top-products-chart"><p class="empty-note">Chargement du classement…</p></div></section>
    <section class="panel dashboard-recent-panel"><div class="panel-header"><div><h2>Ventes récentes</h2><p class="panel-subtitle">Dernières factures enregistrées.</p></div><span class="dashboard-panel-icon" aria-hidden="true">▤</span></div><div class="dashboard-recent-table-wrap"><table class="data-table"><thead><tr><th>Facture</th><th>Client</th><th>Date</th><th>Total</th><th>Statut</th></tr></thead><tbody id="dash-recent-sales"><tr><td colspan="5">Chargement…</td></tr></tbody></table></div></section>
  </div>
  <section class="panel table-panel dashboard-low-stock-panel"><div class="panel-header"><div><h2>Stock sous le seuil minimum</h2><p class="panel-subtitle">Produits à réapprovisionner.</p></div><span class="dashboard-panel-icon dashboard-alert-icon" aria-hidden="true">!</span></div><div style="overflow:auto"><table class="data-table"><thead><tr><th>Produit</th><th>Succursale</th><th>Quantité</th><th>Seuil</th></tr></thead><tbody id="dash-low-stock"><tr><td colspan="4">Chargement…</td></tr></tbody></table></div></section>`;
views['stock-risk'] = {
  label:"Risques de stock",
  kicker:"GESTION PRÉVISIONNELLE",
  title:"Anticipez les <em>risques de stock.</em>",
  description:"Analyse des sorties sur 90 jours, alertes de péremption et propositions d’approvisionnement.",
  action:"",
  html:`<section class="panel"><div class="filter-bar"><label>Succursale<select class="select-field" id="stock-risk-branch"></select></label><button type="button" class="text-button risk-action-button" data-risk-refresh><svg class="risk-action-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 7v5h-5M4 17v-5h5"/><path d="M5.6 9a7 7 0 0 1 11.9-2L20 12M4 12l2.5 5a7 7 0 0 0 11.9-2"/></svg><span>Actualiser l’analyse</span></button></div><p class="panel-subtitle">Le MAD/CMM utilisent les ventes et sorties validées des 90 derniers jours. Les transferts en attente ajustent le stock prévisionnel sans être comptés comme consommation. Les commandes proposées restent modifiables et ne changent pas le stock.</p></section><div class="dashboard-grid risk-summary-grid"><article class="stat-card"><span class="stat-label">Risque de rupture</span><div class="stat-value" id="risk-stockout-count">—</div></article><article class="stat-card"><span class="stat-label">Stock critique</span><div class="stat-value" id="risk-critical-count">—</div></article><article class="stat-card"><span class="stat-label">Surstock</span><div class="stat-value" id="risk-overstock-count">—</div></article><article class="stat-card"><span class="stat-label">Proche expiration</span><div class="stat-value" id="risk-expiry-count">—</div></article><article class="stat-card"><span class="stat-label">Faible rotation</span><div class="stat-value" id="risk-rotation-count">—</div></article><article class="stat-card"><span class="stat-label">À réapprovisionner</span><div class="stat-value" id="risk-order-count">—</div></article></div><section class="panel risk-treasury-panel" id="risk-treasury-panel"><div class="panel-header"><div><h2>Alerte trésorerie</h2><p class="panel-subtitle">Estimation des propositions au coût produit, comparée aux soldes des caisses ouvertes de la succursale.</p></div></div><div class="risk-treasury-content" id="risk-treasury-content"><p class="empty-note">Chargement…</p></div></section><section class="panel"><div class="panel-header"><div><h2>Propositions de réapprovisionnement</h2><p class="panel-subtitle">MAD : sorties moyennes par jour · CMM : sorties moyennes par mois · couverture visée : 30 jours.</p></div><button type="button" class="primary-button risk-action-button" data-risk-create-order><svg class="risk-action-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3h7l5 5v13H7z"/><path d="M14 3v6h6M10 14h6m-3-3v6"/></svg><span>Créer un bon prévisionnel</span></button></div><div style="overflow:auto"><table class="data-table"><thead><tr><th>Sélection</th><th>Référence / produit</th><th>Stock</th><th>MAD</th><th>CMM</th><th>Recommandé</th><th>À commander</th><th>Fournisseur</th><th>Coût unitaire estimé</th></tr></thead><tbody id="risk-recommendation-rows"><tr><td colspan="9">Chargement…</td></tr></tbody></table></div></section><section class="panel"><div class="panel-header"><div><h2>État des risques</h2><p class="panel-subtitle">Le stock suffisant est indiqué explicitement; les lots à écouler en priorité sont signalés séparément.</p></div></div><div style="overflow:auto"><table class="data-table"><thead><tr><th>Produit</th><th>Succursale</th><th>Stock</th><th>MAD / CMM</th><th>Jours estimés</th><th>Flux en attente</th><th>Risque</th><th>Approvisionnement</th></tr></thead><tbody id="risk-stock-rows"><tr><td colspan="8">Chargement…</td></tr></tbody></table></div></section><section class="panel"><div class="panel-header"><div><h2>Lots à écouler en priorité (FEFO)</h2><p class="panel-subtitle">Les lots sont classés par date d’expiration croissante pour suivre la rotation FEFO.</p></div></div><div style="overflow:auto"><table class="data-table"><thead><tr><th>Produit</th><th>Lot</th><th>Date d’expiration</th><th>Jours restants</th><th>Quantité restante</th></tr></thead><tbody id="risk-expiry-rows"><tr><td colspan="5">Chargement…</td></tr></tbody></table></div></section><section class="panel"><div class="panel-header"><div><h2>Bons prévisionnels</h2><p class="panel-subtitle">La transmission crée des approvisionnements entrants en attente; aucune quantité n’est ajoutée au stock avant leur réception.</p></div></div><div style="overflow:auto"><table class="data-table"><thead><tr><th>Référence</th><th>Succursale</th><th>Date</th><th>Articles</th><th>Estimation</th><th>Statut</th><th>Action</th></tr></thead><tbody id="risk-order-rows"><tr><td colspan="7">Chargement…</td></tr></tbody></table></div></section>`
};
views['data-library'] = {
  label:"Jeux de données",
  kicker:"BIBLIOTHÈQUE DE DONNÉES",
  title:"Démarrez avec des données <em>prêtes à l’emploi.</em>",
  description:"Consultez les modèles approuvés pour votre secteur, puis copiez les éléments choisis dans votre entreprise.",
  action:"",
  html:`<section class="panel"><h2>Comment rendre un jeu disponible et l’importer ?</h2><ol><li>Le super-administrateur crée et enregistre le jeu comme brouillon, puis le publie dans la bibliothèque centrale pour le secteur de votre entreprise.</li><li>Dans cette entreprise, ouvrez un jeu avec <strong>Consulter</strong>, choisissez sa version, sa succursale cible et les lignes à reprendre.</li><li>Cliquez sur <strong>Importer les lignes sélectionnées</strong>. Seul l’administrateur de l’entreprise peut lancer l’import.</li></ol><p class="panel-subtitle">La publication se fait dans l’espace Super administration, pas depuis une entreprise. Si aucun jeu ne correspond à votre activité, demandez au super-administrateur d’en créer et publier un pour ce secteur.</p></section><section class="panel"><div class="panel-header"><div><h2>Bibliothèque par secteur</h2><p class="panel-subtitle">Les données copiées sont ajoutées à votre entreprise et ne modifient jamais le jeu de données d’origine.</p></div><input class="search-field" id="dataset-search" type="search" placeholder="Rechercher un jeu de données"></div><div class="dashboard-grid" id="dataset-library-list"><p>Chargement…</p></div></section><section class="panel" id="dataset-detail-panel" hidden><div id="dataset-detail"></div></section><section class="panel"><div class="panel-header"><div><h2>Historique des importations</h2><p class="panel-subtitle">Les imports récents de votre entreprise.</p></div></div><div style="overflow:auto"><table class="data-table"><thead><tr><th>Jeu de données</th><th>Version</th><th>Succursale</th><th>Importé par</th><th>Importé le</th><th>Résultat</th></tr></thead><tbody id="dataset-import-history"><tr><td colspan="6">Chargement…</td></tr></tbody></table></div></section><section class="panel"><div class="panel-header"><div><h2>Autres référentiels importés</h2><p class="panel-subtitle">Services, marques, sous-catégories, types de produits et autres données métier copiés dans votre entreprise.</p></div></div><div style="overflow:auto"><table class="data-table"><thead><tr><th>Type</th><th>Nom</th><th>Succursale</th><th>Description</th><th>Importé le</th></tr></thead><tbody id="dataset-reference-list"><tr><td colspan="5">Chargement…</td></tr></table></div></section>`
};
let activeBranchId = '';
let branchOptions = [];
const branchScopedResources = new Set(['stocks', 'achats', 'caisses', 'ventes', 'fournisseurs']);
let procurementSummaryTimer = null;
let procurementSummaryRequest = 0;
let procurementChartTimer = null;
let procurementChartRequest = 0;
let salesChartTimer = null;
let salesChartRequest = 0;
let cashSearchTimer = null;
let stockRiskData = null;
let stockRiskRequest = 0;
let stockRiskSelectedProducts = null;
let stockRiskProductSearch = '';
const selectedCashMovementReceipts = new Set();
const selectedSaleInvoices = new Set();
function canSelectCompanyBranches(user = sessionUser) {
  if (!user) return false;
  if (!user.succursale_id || user.is_company_admin) return true;
  let permissions = user.permissions || [];
  if (typeof permissions === 'string') { try { permissions = JSON.parse(permissions); } catch { permissions = []; } }
  return Boolean(user.is_main_branch && (permissions.includes('*') || permissions.includes('toutes_succursales')));
}
function hideFixedBranchChoice(select) {
  if (canSelectCompanyBranches() || !sessionUser?.succursale_id) return;
  select.value = String(sessionUser.succursale_id);
  const label = select.closest('label');
  if (label) label.hidden = true;
  select.required = false;
}
const container = document.getElementById('view-container');
const title = document.getElementById('page-title');
const description = document.getElementById('page-description');
const kicker = document.getElementById('page-kicker');
const action = document.getElementById('primary-action');
const breadcrumb = document.getElementById('breadcrumb-label');
const toast = document.getElementById('toast');
const accessPeriodBanner = document.getElementById('access-period-banner');
const accessPeriodBannerSessionKey = 'westock-access-period-banner-started-at';
const accessPeriodBannerDuration = 5 * 60 * 1000;
let accessPeriodBannerTimer;
const routes = {
  '/': 'dashboard',
  '/dashboard': 'dashboard',
  '/stock': 'stock',
  '/bibliotheque-donnees': 'data-library',
  '/risques-stock': 'stock-risk',
  '/approvisionnements': 'procurement',
  '/ventes': 'sales',
  '/caisse': 'cash',
  '/comptabilite': 'accounting',
  '/admin/succursales': 'branches',
  '/admin/clients': 'clients',
  '/client/commande': 'client-order',
  '/admin/utilisateurs': 'users',
  '/succursale/demandes': 'requests',
  '/succursale': 'branch-dashboard',
  '/parametres': 'settings'
};
const viewRoutes = Object.fromEntries(Object.entries(routes).map(([route, view]) => [view, route]));
const themeButton = document.getElementById('theme-button');
const themePanel = document.getElementById('theme-panel');
const themeChoices = document.querySelectorAll('[data-theme-choice]');
const mobilePrimaryNavigation = document.getElementById('mobile-primary-nav');
const themeStorageKey = 'westock-theme';
const enterpriseThemes = [
  {value:'green', label:'Vert'},
  {value:'teal', label:'Turquoise'},
  {value:'blue', label:'Bleu'},
  {value:'navy', label:'Bleu marine'},
  {value:'purple', label:'Violet'},
  {value:'pink', label:'Rose'},
  {value:'red', label:'Rouge'},
  {value:'orange', label:'Orange'},
  {value:'amber', label:'Jaune doré'},
  {value:'black', label:'Noir'},
  {value:'gray', label:'Gris'},
];
const activityTypeLabels = {
  pharmaceutical:'Pharmaceutique',
  commercial:'Commerce général',
  alimentation_boissons:'Alimentation et boissons',
  quincaillerie:'Quincaillerie',
  materiaux_construction:'Matériaux de construction',
  agriculture:'Agriculture',
  informatique_electronique:'Informatique et électronique',
  habillement:'Habillement',
  transport_logistique:'Transport et logistique',
  industrie:'Industrie',
  other:'Autres secteurs',
};
let currentViewName = 'dashboard';
let sessionUser = null;
let stockRiskOrders = [];
let qrCodeModulePromise = null;
const supportedPrintPapers = new Set(['a4', '58mm', '80mm']);
const availablePrintFormats = [
  {value:'a4', label:'A4 — imprimante classique'},
  {value:'57mm', label:'Rouleau thermique 57 mm', width:57, height:null},
  {value:'58mm', label:'Rouleau thermique 58 mm', width:58, height:null},
  {value:'80mm', label:'Rouleau thermique 80 mm', width:80, height:null},
  {value:'110mm', label:'Rouleau thermique 110 mm', width:110, height:null},
  {value:'label-40x30', label:'Étiquette 40 × 30 mm', width:40, height:30},
  {value:'label-50x30', label:'Étiquette 50 × 30 mm', width:50, height:30},
  {value:'label-100x150', label:'Étiquette 100 × 150 mm', width:100, height:150},
  {value:'custom', label:'Format personnalisé (largeur × hauteur)'}
];
const supportedPrintFormats = new Set(availablePrintFormats.map(format => format.value));

function preferredPrintPaper() {
  const paper = String(sessionUser?.preferred_print_paper || 'a4');
  return supportedPrintPapers.has(paper) ? paper : 'a4';
}
function printPaperOptionsMarkup() {
  const preferred = preferredPrintPaper();
  const options = availablePrintFormats
    .map(({value, label}) => `<option value="${value}">${label}${preferred === value ? ' (format préféré)' : ''}</option>`)
    .join('');
  return `<option value="" selected disabled>Choisissez un format de papier…</option>${options}`;
}

function applyTheme(choice) {
  const systemDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const isDark = choice === 'dark' || (choice === 'auto' && systemDark);
  document.documentElement.classList.toggle('dark-theme', isDark);
  themeChoices.forEach(option => option.classList.toggle('selected', option.dataset.themeChoice === choice));
}
function loadTheme() {
  const savedTheme = localStorage.getItem(themeStorageKey) || 'light';
  applyTheme(savedTheme);
}
function applyEnterpriseTheme(theme) {
  const defaultTheme = sessionUser?.enterprise_activity_type === 'pharmaceutical' ? 'green' : 'blue';
  const selectedTheme = enterpriseThemes.some(option => option.value === theme) ? theme : defaultTheme;
  document.documentElement.dataset.enterpriseTheme = selectedTheme;
}

function showToast(message = 'Action enregistrée') { toast.textContent = message; toast.classList.add('show'); setTimeout(() => toast.classList.remove('show'), 2200); }
function updateAccessPeriodBanner(user, message) {
  if (!accessPeriodBanner) return;
  accessPeriodBanner.textContent = message;
  window.clearTimeout(accessPeriodBannerTimer);

  if (!message) {
    accessPeriodBanner.hidden = true;
    return;
  }

  const longTermSubscription = !user.trial_active && user.subscription_active
    && (user.subscription_is_lifetime || Number(user.subscription_days_remaining) > 60);
  if (!longTermSubscription) {
    accessPeriodBanner.hidden = false;
    return;
  }

  const storedStartValue = sessionStorage.getItem(accessPeriodBannerSessionKey);
  const storedStart = storedStartValue === null ? 0 : Number(storedStartValue);
  const hasStoredStart = Number.isFinite(storedStart) && storedStart > 0;
  const startedAt = hasStoredStart ? storedStart : Date.now();
  if (!hasStoredStart) {
    sessionStorage.setItem(accessPeriodBannerSessionKey, String(startedAt));
  }

  const remainingTime = accessPeriodBannerDuration - Math.max(0, Date.now() - startedAt);
  if (remainingTime <= 0) {
    accessPeriodBanner.hidden = true;
    return;
  }

  accessPeriodBanner.hidden = false;
  accessPeriodBannerTimer = window.setTimeout(() => {
    accessPeriodBanner.hidden = true;
  }, remainingTime);
}
function showCashConfirmation(message) {
  const modal = document.createElement('div');
  modal.className = 'entity-modal';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');
  modal.setAttribute('aria-labelledby', 'cash-operation-confirmation-title');
  modal.innerHTML = `<section class="entity-dialog"><h2 id="cash-operation-confirmation-title">Opération de caisse confirmée</h2><p role="status">${escapeHtml(message)}</p><div class="entity-modal-actions"><button type="button" class="modal-submit">Continuer</button></div></section>`;
  document.body.appendChild(modal);
  const continueButton = modal.querySelector('button');
  continueButton.addEventListener('click', () => modal.remove(), {once: true});
  continueButton.focus();
}
function routeFromHash() {
  const hashRoute = window.location.hash.replace(/^#/, '') || '/';
  return routes[hashRoute] || 'dashboard';
}
function navigate(viewName, replace = false) {
  // Refuse aussi les URL directes vers une vue absente du menu de cet utilisateur.
  if (sessionUser) {
    const menuItem = [...document.querySelectorAll('.nav-item[data-view]')].find(item => item.dataset.view === viewName);
    if (menuItem?.hidden) {
      const firstAllowed = [...document.querySelectorAll('.nav-item[data-view]')].find(item => !item.hidden);
      viewName = firstAllowed?.dataset.view || 'settings';
      replace = true;
    }
  }
  const route = viewRoutes[viewName] || '/';
  const nextUrl = `#${route}`;
  if (replace) window.history.replaceState({view: viewName}, '', nextUrl);
  else if (window.location.hash !== nextUrl) window.location.hash = route;
  renderView(viewName);
}
function renderModuleNavigation() {
  const navigation = document.getElementById('module-section-nav');
  if (!navigation) return;
  navigation.replaceChildren();
  const panels = [...container.querySelectorAll('.panel, [data-stock-section-panel]')].filter(panel => {
    if (!panel.hidden) return true;
    if (currentViewName !== 'stock' || !panel.hasAttribute('data-stock-section-panel')) return false;
    const section = panel.dataset.stockSectionPanel;
    return section === 'products' || (section === 'categories' && hasAccess('voir_stock')) ||
      (section === 'suppliers' && hasAccess('voir_fournisseurs')) ||
      (section === 'procurement' && hasAccess('voir_approvisionnements'));
  });
  const items = panels.map((panel, index) => {
    const heading = panel.querySelector('.panel-header h2, h2, h3');
    if (!panel.id) panel.id = `module-section-${currentViewName}-${index + 1}`;
    return {panel, label:heading?.textContent.trim() || views[currentViewName]?.label || 'Section', id:panel.id};
  });
  if (!items.length) {
    const heading = document.querySelector('.page-heading');
    if (!heading) {
      navigation.hidden = true;
      return;
    }
    heading.id = `module-section-${currentViewName}-overview`;
    items.push({panel:heading, label:'Vue générale', id:heading.id});
  }
  navigation.setAttribute('aria-label', `Sections du module ${views[currentViewName]?.label || ''}`);
  navigation.innerHTML = `<span class="module-section-title">Dans ce module</span>${items.map(item => `<a href="#${encodeURIComponent(item.id)}">${escapeHtml(item.label)}</a>`).join('')}`;
  if (!navigation.dataset.bound) {
    navigation.dataset.bound = 'true';
    navigation.addEventListener('click', event => {
      const link = event.target.closest('a[href^="#"]');
      if (!link) return;
      const panel = document.getElementById(decodeURIComponent(link.hash.slice(1)));
      if (!panel) return;
      event.preventDefault();
      if (currentViewName === 'stock' && panel.dataset.stockSectionPanel) selectStockSection(panel.dataset.stockSectionPanel);
      panel.scrollIntoView({behavior:'smooth', block:'start'});
      panel.setAttribute('tabindex', '-1');
      panel.focus({preventScroll:true});
    });
  }
  navigation.hidden = false;
  window.translateInterface?.(navigation);
}
function clientRowMarkup(row) {
  const actions = hasAccess('gerer_clients') ? `<button type="button" data-client-edit="${Number(row.client_id)}" aria-label="Modifier ${escapeHtml(row.name)}">Modifier</button> <button type="button" data-client-delete="${Number(row.client_id)}" aria-label="Supprimer ${escapeHtml(row.name)}">Supprimer</button>` : '\u2014';
  return `<tr><td>${escapeHtml(row.name)}</td><td>${escapeHtml(row.email || '\u2014')}</td><td>${escapeHtml(row.phone || '\u2014')}</td><td>${escapeHtml(row.address || '\u2014')}</td><td>${actions}</td></tr>`;
}
function branchRowMarkup(row) {
  const actions = canSelectCompanyBranches()
    ? `<button class="text-button" data-branch-edit="${Number(row.succursale_id)}">Modifier</button> <button class="text-button" data-branch-delete="${Number(row.succursale_id)}">Supprimer</button>`
    : '—';
  return `<tr><td>${escapeHtml(row.name)}</td><td>${escapeHtml(row.code)}</td><td>${Number(row.est_sucursal_mere) ? '<span class="status success">Principale</span>' : '—'}</td><td>${escapeHtml(row.address || '—')}</td><td>${escapeHtml(row.phone || '—')}</td><td>${actions}</td></tr>`;
}
function renderView(viewName) {
  const view = views[viewName] || views.dashboard;
  currentViewName = viewName;
  container.dataset.viewName = viewName;
  document.querySelectorAll('.nav-item').forEach(item => item.classList.toggle('active', item.dataset.view === viewName));
  kicker.textContent = view.kicker; title.innerHTML = view.title; description.textContent = view.description; breadcrumb.textContent = view.label; action.innerHTML = view.action; action.hidden = !view.action || (viewName === 'branches' && !canSelectCompanyBranches()); action.classList.toggle('user-create-action', viewName === 'users');
  container.innerHTML = view.html;
  const serviceSaleButton=container.querySelector('[data-new-service-sale]');if(serviceSaleButton)serviceSaleButton.hidden=true;
  if (viewName === 'settings') {
    const passwordPanel = container.querySelector('#password-form')?.closest('.panel');
    if (passwordPanel && sessionUser?.is_company_admin) {
      const themePanel = document.createElement('section');
      themePanel.className = 'panel enterprise-theme-panel';
      themePanel.innerHTML = `<h2>Thème de l’entreprise</h2><p class="panel-subtitle">Type d’activité : ${escapeHtml(activityTypeLabels[sessionUser.enterprise_activity_type] || 'Commerciale')}. Ce thème est la couleur par défaut de l’entreprise; un utilisateur peut choisir une couleur personnelle dans ses paramètres.</p><form id="enterprise-theme-form" class="entity-form"><label class="full">Couleur principale<select name="theme_color" required>${enterpriseThemes.map(option => `<option value="${option.value}">${option.label}</option>`).join('')}</select></label><div class="enterprise-theme-preview" aria-hidden="true">${enterpriseThemes.map(option => `<span class="enterprise-theme-swatch enterprise-theme-swatch-${option.value}" title="${option.label}"></span>`).join('')}</div><div class="entity-modal-actions full"><button class="modal-submit">Enregistrer le thème</button></div></form>`;
      passwordPanel.before(themePanel);
      themePanel.querySelector('[name="theme_color"]').value = sessionUser.enterprise_theme_color || (sessionUser.enterprise_activity_type === 'pharmaceutical' ? 'green' : 'blue');
    }
    if (passwordPanel) {
      const personalThemePanel = document.createElement('section');
      personalThemePanel.className = 'panel enterprise-theme-panel';
      personalThemePanel.innerHTML = `<h2>Ma couleur d’interface</h2><p class="panel-subtitle">Ce choix ne modifie que votre interface. Sans choix personnel, la couleur par défaut de l’entreprise est utilisée.</p><form id="user-interface-theme-form" class="entity-form"><label class="full">Couleur de mon interface<select name="theme_color" required><option value="">Couleur par défaut de l’entreprise</option>${enterpriseThemes.map(option => `<option value="${option.value}">${option.label}</option>`).join('')}</select></label><div class="enterprise-theme-preview" aria-hidden="true">${enterpriseThemes.map(option => `<span class="enterprise-theme-swatch enterprise-theme-swatch-${option.value}" title="${option.label}"></span>`).join('')}</div><div class="entity-modal-actions full"><button class="modal-submit" type="submit">Enregistrer ma couleur</button></div></form>`;
      passwordPanel.before(personalThemePanel);
      personalThemePanel.querySelector('[name="theme_color"]').value = sessionUser.interface_theme || '';
      const printPaperPanel = document.createElement('section');
      printPaperPanel.className = 'panel print-paper-preference-panel';
      printPaperPanel.innerHTML = `<h2>Format d’impression</h2><p class="panel-subtitle">Ce format sera proposé par défaut, mais vous pourrez le modifier avant chaque impression. L’imprimante et son pilote doivent prendre en charge le format choisi.</p><form id="print-paper-form" class="entity-form"><label class="full">Format proposé par défaut<select name="paper" required><option value="a4">A4</option><option value="58mm">Rouleau thermique 58 mm</option><option value="80mm">Rouleau thermique 80 mm</option></select></label><div class="entity-modal-actions full"><button class="modal-submit" type="submit">Enregistrer le format</button></div></form>`;
      passwordPanel.before(printPaperPanel);
      printPaperPanel.querySelector('[name="paper"]').value = preferredPrintPaper();
      passwordPanel.insertAdjacentHTML('beforebegin', '<section class="panel service-sales-settings-panel" id="service-sales-company-panel" hidden><h2>Autorisation de vente de services</h2><p class="panel-subtitle">Ce réglage concerne toute l’entreprise et ses succursales. Quand il est désactivé, aucune succursale ne peut vendre de services.</p><form id="company-service-sales-form" class="entity-form"><label class="full"><span>Autoriser la vente de services dans toute l’entreprise</span><input name="enterprise_enabled" type="checkbox" value="1"></label><div class="entity-modal-actions full"><button class="modal-submit">Enregistrer l’autorisation</button></div></form></section><section class="panel service-sales-settings-panel" id="service-sales-branch-panel" hidden><h2>Autorisation de vente de services de ma succursale</h2><p class="panel-subtitle">Ce réglage concerne uniquement cette succursale et reste soumis à l’autorisation de l’entreprise.</p><form id="branch-service-sales-form" class="entity-form"><label class="full"><span>Autoriser la vente de services dans ma succursale</span><input name="branch_enabled" type="checkbox" value="1"></label><div class="entity-modal-actions full"><button class="modal-submit">Enregistrer l’autorisation</button></div></form></section>');
    }
  }
  if (viewName === 'cash') {
    const debtPanel = document.createElement('section');
    debtPanel.className = 'panel table-panel';
    debtPanel.innerHTML = `<div class="panel-header"><div><h2>Suivi des dettes accordées</h2><p class="panel-subtitle">Prêts accordés par l’entreprise à des personnes extérieures et remboursements reçus.</p></div><button type="button" class="cash-action-button cash-action-out" data-cash-debt-open ${hasAccess('modifier_caisse') ? '' : 'hidden'}>＋ Enregistrer une dette</button></div><div style="overflow:auto"><table class="data-table"><thead><tr><th>Bénéficiaire</th><th>Contact</th><th>Succursale</th><th>Date</th><th>Description</th><th>Montant prêté</th><th>Remboursé</th><th>Solde restant</th><th>Statut</th><th>Actions</th></tr></thead><tbody id="cash-debt-rows"><tr><td colspan="10">Chargement…</td></tr></tbody></table></div><div id="cash-debt-summary"></div></section>`;
    const journal = container.querySelector('#cash-movement-rows')?.closest('.panel');
    if (journal) journal.before(debtPanel);
  }
  if (viewName === 'accounting') renderAccountingDraftPanel(container);
  if (viewName === 'stock') configureStockWorkspace();
  configureActivityCharts(viewName);
  configureReportToolbar(viewName);
  if (viewName === 'accounting') {
    const entriesTable = container.querySelector('#accounting-entry-rows')?.closest('table');
    if (entriesTable?.tHead?.rows[0]) {
      const actionHeader = document.createElement('th');
      actionHeader.textContent = 'Annulation';
      entriesTable.tHead.rows[0].append(actionHeader);
    }
  }
  if (viewName === 'requests') {
    const inbox = container.querySelector('[data-accounting-cancellation-inbox]');
    const cashInbox = container.querySelector('[data-cash-cancellation-inbox]');
    const emptyMessage = container.querySelector('[data-no-company-requests]');
    const canManageRequests = accessRequirementAllowed('branch_requests', sessionUser);
    if (inbox) inbox.hidden = !canManageRequests || !hasAccess('voir_comptabilite');
    if (cashInbox) cashInbox.hidden = !canManageRequests || !hasAccess('voir_caisse');
    if (emptyMessage) emptyMessage.hidden = !canManageRequests;
    if (canManageRequests) {
      loadEntryCancellationRequests();
      loadCashMovementCancellationRequests();
    }
  }
  container.querySelectorAll('[data-stock-movement-report]').forEach(button => { button.textContent = 'Afficher fiche de stock'; });
  if (sessionUser) {
    container.querySelectorAll('[data-settings-company]').forEach(node => node.textContent = sessionUser.enterprise_name || '—');
    container.querySelectorAll('[data-settings-user]').forEach(node => node.textContent = sessionUser.full_name || sessionUser.email || '—');
    container.querySelectorAll('[data-settings-role]').forEach(node => node.textContent = sessionUser.role_name || 'Utilisateur');
    const fullNameInput = container.querySelector('[data-profile-full-name]');
    const usernameInput = container.querySelector('[data-profile-username]');
    const emailInput = container.querySelector('[data-profile-email]');
    const companyPanel = container.querySelector('#company-profile-panel');
    if (companyPanel) {
      if (!companyPanel.querySelector('#company-data-cleanup-form')) {
        const cleanup = document.createElement('section');
        cleanup.innerHTML = '<div class="panel-header"><div><h2>Nettoyage des données</h2><p class="panel-subtitle">Supprimez définitivement les données d’un module sur une période choisie.</p></div><button type="button" class="text-button" data-cleanup-toggle>Nettoyer les données</button></div><form id="company-data-cleanup-form" class="entity-form" style="margin-top:16px" hidden><label>Module<select name="module" required><option value="ventes">Ventes</option><option value="approvisionnements">Approvisionnements</option><option value="caisse">Caisse</option><option value="stock">Mouvements de stock</option><option value="comptabilite">Comptabilité</option></select></label><label>Du<input name="from" type="date" required></label><label>Au<input name="to" type="date" required></label><div class="entity-modal-actions full"><button class="modal-submit" type="submit">Nettoyer la période</button></div></form>';
        cleanup.querySelector('#company-data-cleanup-form').style.display = 'none';
        companyPanel.append(cleanup);
      }
      addPhoneNormalizationHints(companyPanel);
      const companyForm = companyPanel.querySelector('#company-profile-form');
      let qrSetting = companyPanel.querySelector('[data-enterprise-qr-setting]');
      if (!qrSetting) {
        qrSetting = document.createElement('label');
        qrSetting.className = 'full qr-feature-setting';
        qrSetting.dataset.enterpriseQrSetting = '';
        qrSetting.innerHTML = '<span>Autoriser les QR codes sur les pièces justificatives</span><span class="qr-feature-choice"><input type="hidden" name="qr_codes_enabled" value="0"><input type="checkbox" data-enterprise-qr-toggle><span>Activé pour l’entreprise</span></span><small>Les QR ne seront imprimés que si la succursale concernée est aussi autorisée.</small>';
        companyForm.querySelector('.entity-modal-actions')?.before(qrSetting);
        const toggle = qrSetting.querySelector('[data-enterprise-qr-toggle]');
        toggle.addEventListener('change', () => { qrSetting.querySelector('[name="qr_codes_enabled"]').value = toggle.checked ? '1' : '0'; });
      }
      const qrToggle = qrSetting.querySelector('[data-enterprise-qr-toggle]');
      qrToggle.checked = Boolean(sessionUser.enterprise_qr_codes_enabled);
      qrSetting.querySelector('[name="qr_codes_enabled"]').value = qrToggle.checked ? '1' : '0';
      companyPanel.querySelector('[data-company-name]').value = sessionUser.enterprise_name || '';
      companyPanel.querySelector('[data-company-email]').value = sessionUser.enterprise_email || '';
      companyPanel.querySelector('[data-company-phone]').value = sessionUser.enterprise_phone || '';
      companyPanel.querySelector('[data-company-address]').value = sessionUser.enterprise_address || '';
      companyPanel.querySelector('[data-company-rccm]').value = sessionUser.enterprise_rccm || '';
      companyPanel.querySelector('[data-company-bp]').value = sessionUser.enterprise_boite_postale || '';
      setCompanyImagePreview(companyPanel.querySelector('[data-company-logo-preview]'), sessionUser.enterprise_logo);
      setCompanyImagePreview(companyPanel.querySelector('[data-company-stamp-preview]'), sessionUser.enterprise_cachet);
      companyPanel.querySelector('[data-company-logo-file]').addEventListener('change', event => previewSelectedImage(event.target, companyPanel.querySelector('[data-company-logo-preview]')));
      companyPanel.querySelector('[data-company-stamp-file]').addEventListener('change', event => previewSelectedImage(event.target, companyPanel.querySelector('[data-company-stamp-preview]')));
    }
    if (fullNameInput) fullNameInput.value = sessionUser.full_name || '';
    if (usernameInput) { usernameInput.value = sessionUser.username || ''; usernameInput.closest('label').hidden = sessionUser.type === 'super_admin'; }
    if (emailInput) emailInput.value = sessionUser.email || '';
  }
  container.querySelectorAll('[data-view-link]').forEach(link => link.addEventListener('click', () => navigate(link.dataset.viewLink)));
  if (viewName === 'stock') {
    loadStock();
    if (hasAccess('voir_fournisseurs')) loadSupplierRows();
    if (hasAccess('voir_approvisionnements')) loadPurchaseRows();
    if (hasAccess('voir_approvisionnements')) loadProcurementTrends();
  }
  if (viewName === 'data-library') loadDatasetLibrary();
  if (viewName === 'users') {
    if (hasAccess('voir_roles') || hasAccess('gerer_roles')) loadRoleList();
    if (hasAccess('gerer_utilisateurs')) loadUserRows();
  }
  if (viewName === 'dashboard') {
    loadDashboardData();
    if (hasAccess('voir_stock')) loadExpiringStock();
  }
  if (viewName === 'sales') {
    loadSalesRows();
    loadSalesTopProducts();
    loadServiceSalesSettings().catch(error => showToast(error.message));
  }
  if (viewName === 'settings') loadServiceSalesSettings().catch(error => showToast(error.message));
  if (viewName === 'cash') loadCashRows();
  if (viewName === 'accounting') loadAccountingData();
  if (viewName === 'branches') loadSimpleRows('succursales', 'branch-rows', 6, branchRowMarkup, 'Aucune succursale enregistrée.');
  if (viewName === 'clients') loadSimpleRows('clients', 'client-rows', 5, clientRowMarkup, 'Aucun client enregistr\u00e9.');
  if (viewName === 'procurement') { loadPurchaseRows(); loadProcurementTrends(); }
  if (viewName === 'stock-risk') loadStockRiskDashboard();
  if (viewName === 'stock' && hasAccess('voir_approvisionnements')) loadProcurementTrends();
  if (viewName === 'branch-dashboard') { loadBranchDashboard(); if (hasAccess('voir_stock')) loadExpiringStock(); }
  if (viewName === 'stock' && hasAccess('voir_stock')) loadExpiringStock();
  applyViewAccess(viewName, sessionUser);
  if (viewName === 'branches' && !canSelectCompanyBranches()) action.hidden = true;
  if (viewName === 'users' && !canSelectCompanyBranches()) container.querySelector('[data-create-role]')?.setAttribute('hidden', '');
  renderModuleNavigation();
  window.translateInterface?.();
  window.scrollTo({top: 0, behavior: 'smooth'});
}
const reportableViews = new Set(['dashboard', 'stock', 'sales', 'cash', 'accounting', 'procurement', 'users', 'branches', 'clients', 'branch-dashboard']);
const reportViewPermissions = {
  dashboard: ['voir_stock', 'voir_ventes', 'voir_approvisionnements', 'voir_caisse'],
  stock: ['voir_stock'],
  sales: ['voir_ventes'],
  cash: ['voir_caisse'],
  accounting: ['voir_comptabilite'],
  procurement: ['voir_approvisionnements'],
  users: ['gerer_utilisateurs', 'voir_roles', 'gerer_roles'],
  branches: ['voir_succursales'],
  clients: ['voir_clients'],
  'branch-dashboard': ['voir_stock'],
};
function configureReportToolbar(viewName) {
  const requiredPermissions = reportViewPermissions[viewName] || [];
  if (!reportableViews.has(viewName) || !requiredPermissions.some(permission => hasAccess(permission))) return;
  const toolbar = document.createElement('div');
  toolbar.className = 'report-toolbar';
  toolbar.dataset.reportToolbar = '';
  toolbar.innerHTML = `<strong>Rapports</strong><label>Du <input type="date" data-report-from></label><label>Au <input type="date" data-report-to></label><input type="search" data-report-search placeholder="${viewName === 'cash' ? 'Client, facture, caisse, paiement…' : 'Produit, client, statut…'}" aria-label="Filtrer le rapport"><span data-report-filter-hint>Filtres appliqués à l’aperçu, à l’impression et à l’export.</span><div class="report-toolbar-actions"><button type="button" data-report-action="preview">Afficher</button><button type="button" data-report-action="print">Imprimer</button><button type="button" data-report-action="pdf">Exporter en PDF</button><button type="button" data-report-action="excel">Exporter vers Excel</button></div>`;
  if (viewName === 'cash') {
    const label=document.createElement('label');label.textContent='Rapport ';const select=document.createElement('select');select.dataset.reportKind='';
    if(hasAccess('voir_ventes'))select.add(new Option('Ventes','sales'));
    if(hasAccess('voir_caisse')) {
      select.add(new Option('Journal de caisse','cash'));
      select.add(new Option('Dettes accordées','debts'));
      select.add(new Option('Rapports des suivis des bénéfices et pertes sur les ventes','profits'));
    }
    select.value=viewName==='cash'?'cash':'sales';if(!select.value&&select.options.length)select.selectedIndex=0;label.append(select);toolbar.insertBefore(label,toolbar.querySelector('[data-report-from]').closest('label'));
  }
  container.prepend(toolbar);
}
function configureActivityCharts(viewName) {
  let target = null;
  let titleText = '';
  let subtitle = '';
  let chartId = '';
  let chartMarkup = '';
  if (viewName === 'sales') {
    target = container.querySelector('#sales-rows')?.closest('section');
    titleText = 'Produits les plus vendus';
    subtitle = 'Classement par quantité vendue sur la période sélectionnée; par défaut, les 30 derniers jours.';
    chartId = 'sales-top-products-chart';
    chartMarkup = `<div id="${chartId}" class="activity-chart-content"><p class="empty-note">Chargement du classement…</p></div>`;
  } else if (viewName === 'procurement' || viewName === 'stock') {
    target = container.querySelector('#purchase-rows')?.closest('section');
    titleText = 'Tendance des approvisionnements';
    subtitle = 'Entrées validées, quantités par unité et montants séparés par monnaie; par défaut, les 30 derniers jours.';
    chartId = 'procurement-trends-chart';
    chartMarkup = `<div id="${chartId}" class="activity-chart-content"><p class="empty-note">Chargement des tendances…</p></div>`;
  }
  if (!target || !chartId) return;
  const existing = container.querySelector(`.${chartId}`)?.closest('.activity-chart-panel');
  if (existing) existing.remove();
  const panel = document.createElement('section');
  panel.className = 'panel activity-chart-panel';
  panel.innerHTML = `<div class="panel-header"><div><h2>${escapeHtml(titleText)}</h2><p class="panel-subtitle">${escapeHtml(subtitle)}</p></div></div>${chartMarkup}`;
  target.after(panel);
}
function reportDateColumn(row = null) {
  if (currentViewName === 'sales') return 4;
  if (currentViewName === 'cash') {
    if (row?.closest('tbody')?.id === 'cash-movement-rows') return 0;
    if (selectedReportKind() === 'sales') return 4;
    if (selectedReportKind() === 'profits') return 0;
    if (selectedReportKind() === 'debts') return 3;
    return 0;
  }
  if (currentViewName === 'stock' && container.querySelector('[data-stock-section].active')?.dataset.stockSection === 'procurement') return 2;
  if (currentViewName === 'procurement') return 2;
  return -1;
}
function reportFilterValues() {
  return {from:container.querySelector('[data-report-from]')?.value || '', to:container.querySelector('[data-report-to]')?.value || '', search:(container.querySelector('[data-report-search]')?.value || '').trim().toLocaleLowerCase('fr')};
}
function formatReportDate(value) {
  if (!value) return '';
  return new Date(`${value}T00:00:00`).toLocaleDateString('fr-FR');
}
function stockReportPeriod(filters, movements) {
  const firstMovement = movements[0]?.movement_date ? String(movements[0].movement_date).slice(0, 10) : '';
  const lastMovement = movements.length ? String(movements[movements.length - 1].movement_date).slice(0, 10) : '';
  const from = filters.from || firstMovement;
  const to = filters.to || lastMovement;
  if (from && to) return `du ${formatReportDate(from)} au ${formatReportDate(to)}`;
  if (from) return `à partir du ${formatReportDate(from)}`;
  if (to) return `jusqu’au ${formatReportDate(to)}`;
  return 'toutes périodes';
}
function filterCurrentReport() {
  const {from, to, search} = reportFilterValues();
  currentReportSource().querySelectorAll('[data-report-total]').forEach(row => row.remove());
  currentReportSource().querySelectorAll('table tbody tr').forEach(row => {
    if (row.dataset.reportTotal === 'true') { row.hidden = false; return; }
    const dateText = reportDateColumn(row) >= 0 ? (row.dataset.reportDate || '') : '';
    const dateMatch = !dateText || ((!from || dateText >= from) && (!to || dateText <= to));
    const searchableText = `${row.textContent} ${row.dataset.searchText || ''}`.toLocaleLowerCase('fr');
    row.hidden = !(dateMatch && (!search || searchableText.includes(search)));
  });
  const hint = container.querySelector('[data-report-filter-hint]');
  if (hint) hint.textContent = [from && `Du ${from}`, to && `au ${to}`, search && `Recherche : ${search}`].filter(Boolean).join(' · ') || 'Aucun filtre actif';
  updateProcurementSummary();
}
function updateProcurementSummary() {
  if (currentViewName !== 'procurement' && !(currentViewName === 'stock' && container.querySelector('[data-stock-section].active')?.dataset.stockSection === 'procurement')) return;
  const {from, to, search} = reportFilterValues();
  const requestId = ++procurementSummaryRequest;
  clearTimeout(procurementSummaryTimer);
  procurementSummaryTimer = setTimeout(async () => {
    try {
      const rows = await fetchReportData('procurement-summary', {date_debut:from, date_fin:to, recherche:search});
      if (requestId !== procurementSummaryRequest) return;
      const quantityIn = new Map();
      const quantityOut = new Map();
      rows.forEach(row => addUnitQuantity(row.movement_type === 'IN' ? quantityIn : quantityOut, row.unit_abbreviation || row.unit_name, row.total_quantity));
      const balance = new Map(quantityIn);
      for (const [unit, quantity] of quantityOut) balance.set(unit, (balance.get(unit) || 0) - quantity);
      const inField = container.querySelector('#purchase-total-in');
      const outField = container.querySelector('#purchase-total-out');
      const balanceField = container.querySelector('#purchase-balance');
      if (inField) inField.textContent = unitTotalsLabel(quantityIn);
      if (outField) outField.textContent = unitTotalsLabel(quantityOut);
      if (balanceField) balanceField.textContent = unitTotalsLabel(balance);
      [inField, outField, balanceField].forEach(field => field?.classList.add('quantity-by-unit'));
    } catch (error) {
      if (requestId === procurementSummaryRequest) showToast(error.message);
    }
  }, 250);
}
function currentReportSource() {
  if (currentViewName === 'stock') return container.querySelector('[data-stock-section-panel]:not([hidden])') || container;
  return container;
}
function selectedReportKind(){return container.querySelector('[data-report-kind]')?.value||(currentViewName==='cash'?'cash':'sales');}
function currentReportTitle() {
  if (currentViewName === 'sales' || currentViewName === 'cash') return selectedReportKind()==='debts'?'Rapport des dettes accordées':selectedReportKind()==='profits'?'Rapports des suivis des bénéfices et pertes sur les ventes':selectedReportKind()==='cash'?'Journal de caisse':'Rapport des ventes';
  if (currentViewName === 'stock') {
    const activeSection = container.querySelector('[data-stock-section].active');
    if (activeSection) return `Stock · ${activeSection.textContent.trim()}`;
  }
  return views[currentViewName]?.label || 'Rapport';
}
function currentReportBranch() {
    if (activeBranchId) return branchOptions.find(branch => Number(branch.succursale_id) === Number(activeBranchId))?.name || 'Succursale sélectionnée';
  if (currentViewName === 'stock') {
    const branchSelect = document.getElementById('stock-branch');
    if (branchSelect?.value) return branchSelect.selectedOptions[0]?.textContent || 'Succursale sélectionnée';
    if (canSelectCompanyBranches()) return 'Toute l’entreprise';
  }
  return sessionUser?.branch_name || 'Toute l’entreprise';
}
function isCompanyWideReport() {
  const stockBranch = currentViewName === 'stock' ? document.getElementById('stock-branch')?.value : '';
  return !activeBranchId && !stockBranch && canSelectCompanyBranches();
}
function setBranchColumnVisibility(root, visible) {
  root.querySelectorAll('table').forEach(table => {
    const headers = [...table.querySelectorAll('thead th')];
    headers.forEach((header, index) => {
      if (!/succursale|branche/i.test(header.textContent.trim())) return;
      header.hidden = !visible;
      table.querySelectorAll('tbody tr').forEach(row => {
        if (row.cells[index]) row.cells[index].hidden = !visible;
      });
    });
  });
}
function removeBranchColumns(root) {
  if (isCompanyWideReport()) return;
  root.querySelectorAll('[data-report-total]').forEach(row => row.remove());
  root.querySelectorAll('table').forEach(table => {
    const headers = [...table.querySelectorAll('thead th')];
    const indices = headers.map((cell, index) => /succursale|branche/i.test(cell.textContent.trim()) ? index : -1).filter(index => index >= 0).reverse();
    indices.forEach(index => table.querySelectorAll('tr').forEach(row => row.children[index]?.remove()));
  });
  addReportTableTotals(root);
}
function addReportTableTotals(root) {
  root.querySelectorAll('table').forEach(table => {
    if (table.dataset.skipReportTotals === 'true') return;
    const headers = [...table.querySelectorAll('thead th')];
    const body = table.tBodies[0];
    if (!headers.length || !body || !body.rows.length || body.querySelector('[data-report-total]')) return;
    if (body.querySelector('[data-purchase-movement]')) {
      const totals = new Map();
      [...body.rows].forEach(row => {
        if (row.hidden || row.dataset.purchaseStatus !== 'RECEIVED') return;
        const movement = row.dataset.purchaseMovement;
        if (movement !== 'IN' && movement !== 'OUT') return;
        const unit = row.dataset.purchaseUnit || '';
        const key = `${movement}\u0000${unit}`;
        const total = totals.get(key) || {movement, unit, quantity:0, amounts:new Map()};
        total.quantity += Number(row.dataset.purchaseQuantity || 0);
        const amounts = JSON.parse(row.dataset.purchaseAmounts || '[]');
        amounts.forEach(({currency = '', amount = 0}) => {
          const normalizedCurrency = String(currency).trim().toUpperCase();
          total.amounts.set(normalizedCurrency, (total.amounts.get(normalizedCurrency) || 0) + Number(amount));
        });
        totals.set(key, total);
      });
      const quantityIndex = headers.findIndex(header => /^quantité$/i.test(header.textContent.trim()));
      const exitIndex = headers.findIndex(header => /quantité sortie/i.test(header.textContent));
      const entryIndex = headers.findIndex(header => /quantité entrée/i.test(header.textContent));
      const amountIndex = headers.findIndex(header => /^total$/i.test(header.textContent.trim()));
      const amountIndices = headers.map((header, index) => /^montant\s+.+$/i.test(header.textContent.trim()) ? index : -1).filter(index => index >= 0);
      if (quantityIndex >= 0 && exitIndex >= 0 && entryIndex >= 0 && (amountIndex >= 0 || amountIndices.length)) {
        for (const total of totals.values()) {
          const row = body.insertRow();
          row.dataset.reportTotal = 'true';
          row.className = 'report-total-row';
          const label = row.insertCell();
          label.colSpan = quantityIndex;
          label.textContent = `Total ${total.movement === 'IN' ? 'des entrées' : 'des sorties'}${total.unit ? ` (${total.unit})` : ''}`;
          headers.forEach((_, index) => {
            if (index < quantityIndex) return;
            const cell = row.insertCell();
            if (index === (total.movement === 'IN' ? entryIndex : exitIndex)) {
              cell.textContent = `${total.quantity.toLocaleString('fr-FR', {maximumFractionDigits:2})}${total.unit ? ` ${total.unit}` : ''}`;
            } else if (index === amountIndex && total.amounts.size) {
              cell.textContent = [...total.amounts].map(([currency, amount]) => moneyCurrencyLabel(amount, currency)).join(' / ');
            } else if (amountIndices.includes(index)) {
              const currency = headers[index].textContent.trim().replace(/^montant\s+/i, '').toUpperCase();
              cell.textContent = moneyCurrencyLabel(total.amounts.get(currency) || 0, currency);
            }
          });
        }
      }
      return;
    }
    const totalColumns = headers.map((header, index) => /quantit|entr[eé]e|sortie|ajustement|solde|total|montant|pr[eê]t[eé]|rembours[eé]|articles?|avant|apr[eè]s|op[eé]rations/i.test(header.textContent) ? index : -1).filter(index => index >= 0);
    if (!totalColumns.length) return;
    const totals = new Map();
    totalColumns.forEach(index => {
      const sums = new Map();
      [...body.rows].forEach(row => {
        if (row.hidden || row.dataset.reportTotal === 'true') return;
        const cell = row.cells[index];
        if (!cell || row.cells.length !== headers.length) return;
        const raw = cell.textContent.trim();
        const match = raw.match(/-?\d[\d\s\u00a0.,]*/);
        if (!match) return;
        let numeric = match[0].replace(/[\s\u00a0]/g, '');
        if (numeric.includes(',') && numeric.includes('.')) numeric = numeric.lastIndexOf(',') > numeric.lastIndexOf('.') ? numeric.replace(/\./g, '').replace(',', '.') : numeric.replace(/,/g, '');
        else if (numeric.includes(',')) numeric = numeric.replace(',', '.');
        const value = Number(numeric);
        if (!Number.isFinite(value)) return;
        const currency = row.dataset.reportCurrency || raw.slice(match.index + match[0].length).trim();
        sums.set(currency, (sums.get(currency) || 0) + value);
      });
      if (sums.size) totals.set(index, [...sums].map(([currency, sum]) => `${sum.toLocaleString('fr-FR', {maximumFractionDigits:2})}${currency ? ` ${currency}` : ''}`).join(' / '));
    });
    if (!totals.size) return;
    const row = body.insertRow(); row.dataset.reportTotal = 'true'; row.className = 'report-total-row';
    const firstTotal = Math.min(...totals.keys());
    if (firstTotal > 0) { const label = row.insertCell(); label.colSpan = firstTotal; label.textContent = 'TOTAL'; }
    headers.forEach((_, index) => {
      if (index < firstTotal) return;
      const cell = row.insertCell(); cell.textContent = totals.get(index) || '';
    });
  });
}
async function selectedReportNode(){
  const kind=selectedReportKind();
  const {from,to,search}=reportFilterValues();
  const params={};
  if(from)params.date_debut=from;
  if(to)params.date_fin=to;
  if(search)params.recherche=search;
  if(kind==='profits'){
    const showBranchColumn=isCompanyWideReport();
    let reportPage=await fetchReportPage('cash-sales-profit',1,params,100);
    const rows=[...reportPage.rows];
    const currencies=new Map(reportPage.summary.map(item=>[String(item.monais||'').trim().toUpperCase(),{
      quantity:Number(item.quantity||0),
      sales:Number(item.sales_total||0),
      cost:Number(item.cost_total||0),
      profit:Number(item.profit_total||0),
      loss:Number(item.loss_total||0)
    }]));
    for(let page=2;page<=reportPage.pagination.pages;page++){
      reportPage=await fetchReportPage('cash-sales-profit',page,params,100);
      rows.push(...reportPage.rows);
    }
    const node=document.createElement('section');node.className='panel';
    node.innerHTML=`<div class="panel-header"><div><h2>${escapeHtml(currentReportTitle())}</h2><p class="panel-subtitle">Le coût est calculé à partir des lots achetés lorsqu’ils sont disponibles, sinon du coût enregistré sur le produit. Les ventes nettes tiennent compte des réductions. Le pourcentage indique le résultat net en proportion des ventes nettes : (bénéfices − pertes) ÷ ventes nettes × 100. Un résultat positif signifie un bénéfice; un résultat négatif signifie une perte.</p></div></div>${currencies.size?`<div style="overflow:auto"><table class="data-table"><thead><tr><th>Monnaie</th><th>Quantité vendue</th><th>Ventes nettes</th><th>Coût total</th><th>Bénéfices</th><th>Pertes</th><th>Résultat net / ventes</th></tr></thead><tbody>${[...currencies].map(([currency,total])=>{const netResult=total.profit-total.loss;const margin=total.sales>0?`${(netResult/total.sales*100).toLocaleString('fr-FR',{minimumFractionDigits:2,maximumFractionDigits:2})} %`:'—';return `<tr><td>${escapeHtml(currency)}</td><td>${total.quantity.toLocaleString('fr-FR')}</td><td>${escapeHtml(moneyCurrencyLabel(total.sales,currency))}</td><td>${escapeHtml(moneyCurrencyLabel(total.cost,currency))}</td><td>${escapeHtml(moneyCurrencyLabel(total.profit,currency))}</td><td>${escapeHtml(moneyCurrencyLabel(total.loss,currency))}</td><td>${escapeHtml(margin)}</td></tr>`}).join('')}</tbody></table></div>`:''}<div style="overflow:auto"><table class="data-table"><thead><tr>${['Date','Facture','Client',...(showBranchColumn?['Succursale']:[]),'Vendeur','Produit','Quantité','Coût unitaire','Prix de vente unitaire','Réduction','Ventes nettes','Coût total','Bénéfice','Perte','Résultat net / ventes','Monnaie'].map(header=>`<th>${escapeHtml(header)}</th>`).join('')}</tr></thead><tbody data-profit-details></tbody></table></div>`;
    const reportTables=node.querySelectorAll('.data-table');
    if(reportTables.length===2){
      reportTables[0].dataset.skipReportTotals='true';
      reportTables[1].dataset.skipReportTotals='true';
      reportTables[1].after(reportTables[0]);
    }
    const body=node.querySelector('[data-profit-details]');
    const unitCostLabel=(value,currency)=>`${Number(value||0).toLocaleString('fr-FR',{minimumFractionDigits:2,maximumFractionDigits:4})} ${String(currency||'').trim()}`.trim();
    rows.forEach(item=>{
      const row=body.insertRow();
      row.dataset.reportDate=String(item.sale_date||'').slice(0,10);
      const netSales=Number(item.subtotal||0);
      const netResult=Number(item.profit||0)-Number(item.loss||0);
      const margin=netSales>0?`${(netResult/netSales*100).toLocaleString('fr-FR',{minimumFractionDigits:2,maximumFractionDigits:2})} %`:'—';
      const values=[dateLabel(item.sale_date),item.invoice_no,item.client_name||'Client comptoir',...(showBranchColumn?[item.branch_name||'—']:[]),item.cashier||'—',item.product_name,Number(item.quantity),unitCostLabel(item.unit_cost,item.monais),moneyCurrencyLabel(item.unit_price,item.monais),moneyCurrencyLabel(item.discount_amount,item.monais),moneyCurrencyLabel(item.subtotal,item.monais),moneyCurrencyLabel(item.cost_total,item.monais),moneyCurrencyLabel(item.profit,item.monais),moneyCurrencyLabel(item.loss,item.monais),margin,item.monais];
      row.innerHTML=values.map(value=>`<td>${escapeHtml(value)}</td>`).join('');
    });
    if(!rows.length){const empty=body.insertRow();empty.innerHTML=`<td colspan="${15+(showBranchColumn?1:0)}">Aucune vente trouvée pour cette période et cette recherche.</td>`;}
    return node;
  }
  if(kind==='debts'){
    const rows=await fetchAllReportRows('cash-debts',params);
    const currencies=[...new Set(rows.map(item=>String(item.monais||'').trim().toUpperCase()).filter(Boolean))].sort();
    const showBranchColumn=isCompanyWideReport();
    const node=document.createElement('section');node.className='panel';
    node.innerHTML=`<div class="panel-header"><h2>${escapeHtml(currentReportTitle())}</h2></div><table class="data-table"><thead><tr>${['Bénéficiaire','Téléphone',...(showBranchColumn?['Succursale']:[]),'Date','Description',...currencies.flatMap(currency=>[`${currency} · Prêté`,`${currency} · Remboursé`,`${currency} · Solde`]),'Statut'].map(h=>`<th>${escapeHtml(h)}</th>`).join('')}</tr></thead><tbody></tbody></table>`;
    const body=node.querySelector('tbody');
    const totalsByCurrency=new Map(currencies.map(currency=>[currency,{loaned:0,repaid:0,balance:0}]));
    rows.forEach(item=>{
      const row=body.insertRow();
      row.dataset.reportDate=String(item.date_dette||'').slice(0,10);
      const currency=String(item.monais||'').trim().toUpperCase();
      const totals=totalsByCurrency.get(currency);
      if(totals){
        totals.loaned+=Number(item.montant||0);
        totals.repaid+=Number(item.montant_rembourse||0);
        totals.balance+=Number(item.solde_restant||0);
      }
      row.innerHTML=[item.beneficiaire,item.telephone||'—',...(showBranchColumn?[item.branch_name||'—']:[]),dateLabel(item.date_dette),item.description||'—',...currencies.flatMap(reportCurrency=>reportCurrency===currency?[moneyCurrencyLabel(item.montant,reportCurrency),moneyCurrencyLabel(item.montant_rembourse,reportCurrency),moneyCurrencyLabel(item.solde_restant,reportCurrency)]:['—','—','—'])].map(value=>`<td>${escapeHtml(value)}</td>`).join('')+`<td>${statusBadgeMarkup(item.statut)}</td>`;
    });
    if(!rows.length){const empty=body.insertRow();empty.innerHTML=`<td colspan="${5+(showBranchColumn?1:0)+currencies.length*3}">Aucune dette trouvée pour cette période et cette recherche.</td>`;}
    else{
      const totalRow=body.insertRow();
      totalRow.className='report-total-row';
      totalRow.dataset.reportTotal='true';
      const totalValues=['TOTAL PAR MONNAIE',...Array(showBranchColumn?4:3).fill(''),...currencies.flatMap(currency=>{
        const total=totalsByCurrency.get(currency);
        return [moneyCurrencyLabel(total.loaned,currency),moneyCurrencyLabel(total.repaid,currency),moneyCurrencyLabel(total.balance,currency)];
      }),''];
      totalRow.innerHTML=totalValues.map(value=>`<td>${escapeHtml(value)}</td>`).join('');
    }
    return node;
  }
  const action=kind==='sales'?'sales-list':'cash-movements';
  const rows=await fetchAllReportRows(action,params);
  const isSales=kind==='sales';
  const showBranchColumn=isCompanyWideReport();
  const currencies=isSales?[...new Set(rows.flatMap(item=>[
    ...(Array.isArray(item.currency_totals)&&item.currency_totals.length?item.currency_totals:[item]),
    ...(Array.isArray(item.paid_currency_totals)?item.paid_currency_totals:[])
  ].map(balance=>String(balance.monais||'').trim().toUpperCase()).filter(Boolean)))].sort():[...new Set(rows.map(item=>String(item.monais||'').trim().toUpperCase()).filter(Boolean))].sort();
  const headers=isSales?['Facture','Client',...(showBranchColumn?['Succursale']:[]),'Vendeur','Date','Produits',...currencies.flatMap(currency=>[`${currency} · Total`,`${currency} · Payé`]),'Statut']:['Date',...(showBranchColumn?['Succursale']:[]),'Caisse','Motif','Référence',...currencies.flatMap(currency=>[`${currency} · Entrées`,`${currency} · Sorties`])];
  const node=document.createElement('section');node.className='panel';node.innerHTML=`<div class="panel-header"><h2>${currentReportTitle()}</h2></div><table class="data-table"><thead><tr>${headers.map(h=>`<th>${escapeHtml(h)}</th>`).join('')}</tr></thead><tbody></tbody></table>`;
  const body=node.querySelector('tbody');
  const totalsByCurrency=new Map();
  currencies.forEach(currency=>totalsByCurrency.set(currency,isSales?{total:0,paid:0}:{entries:0,exits:0}));
  rows.forEach(item=>{
    const day=String(isSales?item.sale_date:item.movement_date).slice(0,10);
    const type=isSales?'':item.type==='ENTREE'?'Entrée':'Sortie';
    const reference=item.reference_id?`#${Number(item.reference_id)}`:'—';
    const amount=isSales?'':moneyCurrencyLabel(item.amount,item.monais);
    const searchText=isSales
      ?[item.invoice_no,item.client_name||'Client comptoir',item.branch_name||'—',item.seller_name||item.cashier||'—',dateLabel(item.sale_date),item.product_names||'',saleCurrencyAmounts(item,'total_amount'),saleCurrencyAmounts(item,'amount_paid'),saleStatusLabel(item.status)].join(' ')
      :[dateLabel(item.movement_date),item.cash_name,item.branch_name||'—',item.cashier||'—',item.invoice_no||'',item.client_name||'',item.dette_beneficiaire||'',item.dette_telephone||'',item.dette_description||'',item.payment_mode||'',item.bank_reference||'',type,item.reason||'—',reference,amount].join(' ');
    if ((from&&day<from)||(to&&day>to)||(search&&!searchText.toLocaleLowerCase('fr').includes(search))) return;
    const currency=String(item.monais||'').trim().toUpperCase();
    const saleBalances=isSales?(Array.isArray(item.currency_totals)&&item.currency_totals.length?item.currency_totals:[item]):[];
    const salePayments=Array.isArray(item.paid_currency_totals)&&item.paid_currency_totals.length
      ?item.paid_currency_totals
      :saleBalances.filter(balance=>Number(balance.amount_paid||0)>0).map(balance=>({monais:balance.monais,amount_paid:balance.amount_paid}));
    const values=isSales
      ?[item.invoice_no,item.client_name||'Client comptoir',...(showBranchColumn?[item.branch_name||'—']:[]),item.seller_name||item.cashier||'—',dateLabel(item.sale_date),item.product_names||'—',...currencies.flatMap(reportCurrency=>{const balance=saleBalances.find(entry=>String(entry.monais||'').trim().toUpperCase()===reportCurrency);const paid=salePayments.find(entry=>String(entry.monais||'').trim().toUpperCase()===reportCurrency);const totals=totalsByCurrency.get(reportCurrency);if(balance&&totals)totals.total+=Number(balance.total_amount||0);if(paid&&totals)totals.paid+=Number(paid.amount_paid||0);return [balance?moneyCurrencyLabel(balance.total_amount,reportCurrency):'—',paid?moneyCurrencyLabel(paid.amount_paid,reportCurrency):'—'];}),saleStatusLabel(item.status)]
      :[dateLabel(item.movement_date),...(showBranchColumn?[item.branch_name||'—']:[]),item.cash_name,[item.reason,item.dette_telephone?`Téléphone : ${item.dette_telephone}`:'',item.dette_description].filter(Boolean).join(' · ')||'—',reference,...currencies.flatMap(reportCurrency=>[
        currency===reportCurrency&&item.type==='ENTREE'?amount:'—',
        currency===reportCurrency&&item.type==='SORTIE'?amount:'—'
      ])];
    const row=body.insertRow();
    row.dataset.reportDate=day;
    row.innerHTML=values.map(value=>`<td>${escapeHtml(value)}</td>`).join('');
    if (!isSales) {
      const totals=totalsByCurrency.get(currency);
      if (totals) {
        const movementAmount=Number(item.amount||0);
        if (item.type==='ENTREE') totals.entries+=movementAmount;
        else if (item.type==='SORTIE') totals.exits+=movementAmount;
      }
    }
  });
  if (isSales&&totalsByCurrency.size) {
    const totalRow=body.insertRow();
    totalRow.className='report-total-row';totalRow.dataset.reportTotal='true';
    totalRow.innerHTML=`<td colspan="${showBranchColumn?6:5}">Total</td>${[...totalsByCurrency].flatMap(([currency,totals])=>[`<td>${escapeHtml(moneyCurrencyLabel(totals.total,currency))}</td>`,`<td>${escapeHtml(moneyCurrencyLabel(totals.paid,currency))}</td>`]).join('')}<td></td>`;
  }
  if (!isSales) {
    if (!body.rows.length) {
      const emptyRow=body.insertRow();
      emptyRow.innerHTML=`<td colspan="${headers.length}">Aucun mouvement pour cette période.</td>`;
    }
    if (totalsByCurrency.size) {
      const totalRow=body.insertRow();
      totalRow.className='report-total-row';
      totalRow.dataset.reportTotal='true';
      totalRow.innerHTML=`<td colspan="${showBranchColumn?5:4}">Total</td>${[...totalsByCurrency].flatMap(([currency,totals])=>[
        `<td>${escapeHtml(moneyCurrencyLabel(totals.entries,currency))}</td>`,
        `<td>${escapeHtml(moneyCurrencyLabel(totals.exits,currency))}</td>`
      ]).join('')}`;
    }
  }
  return node;
}
async function cloneReportContent() {
  const clone = (currentViewName==='cash'||currentViewName==='sales'?await selectedReportNode():currentReportSource().cloneNode(true));
  for (const body of clone.querySelectorAll('tbody[id]')) {
    const loadRows = reportRowLoaders.get(body.id);
    if (loadRows) body.innerHTML = await loadRows();
  }
  const {from, to, search} = reportFilterValues();
  clone.querySelectorAll('table tbody tr').forEach(row => {
    if (row.dataset.reportTotal === 'true') return;
    const dateText = reportDateColumn(row) >= 0 ? (row.dataset.reportDate || '') : '';
    const dateMatch = !dateText || ((!from || dateText >= from) && (!to || dateText <= to));
    row.hidden = !(dateMatch && (!search || row.textContent.toLocaleLowerCase('fr').includes(search)));
  });
  clone.querySelectorAll('[hidden], .report-toolbar, .filter-bar, button, input, select, textarea').forEach(node => node.remove());
  clone.querySelectorAll('.list-pagination').forEach(node => node.remove());
  clone.querySelectorAll('table').forEach(table => {
    const headers = [...table.querySelectorAll('thead th')];
    const removeColumns = headers.map((cell, index) => /^(actions?|bon|utilisateur|caissier|préparé par|créé par|nom de l’utilisateur)$/i.test(cell.textContent.trim()) ? index : -1).filter(index => index >= 0).reverse();
    removeColumns.forEach(index => table.querySelectorAll('tr').forEach(row => row.children[index]?.remove()));
  });
  removeBranchColumns(clone);
  addReportTableTotals(clone);
  return clone.innerHTML;
}
function reportDocument(title, content, note = '', orientation = 'portrait') {
  const enterprise = escapeHtml(sessionUser?.enterprise_name || 'ALBA-GEST');
  const companyDetails = [sessionUser?.enterprise_address, sessionUser?.enterprise_phone && `Tél. : ${sessionUser.enterprise_phone}`, sessionUser?.enterprise_email, sessionUser?.enterprise_rccm && `RCCM : ${sessionUser.enterprise_rccm}`, sessionUser?.enterprise_boite_postale && `BP : ${sessionUser.enterprise_boite_postale}`].filter(Boolean).map(value => `<p>${escapeHtml(value)}</p>`).join('');
  const branch = escapeHtml(currentReportBranch());
  const filters = reportFilterValues();
  const filterSummary = [filters.from && `Du ${formatReportDate(filters.from)}`, filters.to && `au ${formatReportDate(filters.to)}`, filters.search && `Recherche : ${filters.search}`].filter(Boolean).join(' · ');
  return `<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${escapeHtml(title)} · ${enterprise}</title><style>
    @page{size:${orientation === 'landscape' ? 'A4 landscape' : 'A4'};margin:${orientation === 'landscape' ? '8mm' : '12mm'}}*{box-sizing:border-box}body{font:12px Arial,sans-serif;color:#1d2926;margin:0}header{position:relative;display:flex;justify-content:center;align-items:center;text-align:center;border-bottom:2px solid #147c70;padding-bottom:12px;margin-bottom:18px}header>div{width:100%}h1{font-size:21px;color:#126b5e;margin:0 0 6px}h2{font-size:15px;margin:15px 0 8px}p{margin:4px 0;color:#53635d}.report-table,.data-table{width:100%;border-collapse:collapse;margin:12px 0 18px}.report-table th,.report-table td,.data-table th,.data-table td{border:1px solid #cfd9d3;padding:7px;text-align:left;font-size:10px}.report-table th,.data-table th{background:#eaf3ee;color:#254b42}.report-total-row td{font-weight:800;background:#eaf3ee;border-top:2px solid #147c70}.panel,.stat-card{border:0;box-shadow:none;padding:0;margin:10px 0}.dashboard-grid{display:grid;grid-template-columns:repeat(2,1fr);gap:10px}.stat-card{border:1px solid #d9e3dd;padding:10px}.stat-label{display:block;font-size:10px;color:#53635d}.stat-value{font-size:17px;font-weight:bold;margin-top:5px}.status{border:1px solid #ccd8d1;padding:2px 5px}.empty-note{padding:10px;color:#53635d}.report-note{font-size:10px;color:#73807b;margin-top:12px}.report-company-footer{text-align:center;font-size:8px;color:#73807b;margin-top:20px}.signature-row{display:flex;justify-content:space-between;gap:30px;margin-top:38px}.signature-row div{width:42%;border-top:1px solid #697972;padding-top:6px;font-size:10px}.print-controls{position:sticky;top:0;display:flex;align-items:center;justify-content:flex-end;gap:8px;background:#fff;padding:10px;border-bottom:1px solid #ddd}.print-controls label{font-size:13px;font-weight:600}.print-controls select,.print-controls button{border:1px solid #cbd5e1;border-radius:5px;padding:9px 12px;font:inherit}.print-controls button{border:0;background:#147c70;color:#fff;font-weight:bold;cursor:pointer}.print-controls button:disabled{opacity:.6;cursor:wait}.print-hint{margin-right:auto;color:#53635d;font-size:11px}@media print{.print-controls{display:none!important}}
  </style></head><body><div class="print-controls"><span class="print-hint">Choisissez la taille ici, puis sélectionnez l’imprimante dans la fenêtre d’impression.</span><label for="print-paper-select">Type d’imprimante / format :</label><select id="print-paper-select" aria-label="Type d’imprimante et format du papier">${printPaperOptionsMarkup()}</select><button type="button" data-start-print disabled>Préparation de la pièce…</button><button type="button" onclick="window.close()">Fermer</button></div><header><div><h1>${escapeHtml(title)}</h1><p class="report-company-name"><strong>${enterprise}</strong></p>${companyDetails}<p>${branch}</p>${filterSummary ? `<p>Période et filtres : ${escapeHtml(filterSummary)}</p>` : ''}</div></header><main>${content}${note ? `<p class="report-note">${escapeHtml(note)}</p>` : ''}</main><footer class="report-company-footer">${enterprise}</footer></body></html>`;
}
function reportPageOrientation(content) {
  const report = new DOMParser().parseFromString(content, 'text/html');
  const widestTable = [...report.querySelectorAll('table')].reduce((max, table) =>
    Math.max(max, table.querySelectorAll('thead th').length), 0);
  return widestTable >= 6 ? 'landscape' : 'portrait';
}
function thermalPrintRules(width, height = null) {
  const tableFontSize = width <= 58 ? '7px' : width <= 80 ? '8px' : '9px';
  const pageHeight = height === null ? 'auto' : `${height}mm`;
  const margin = height === null ? '2mm' : '1mm';
  return `@page{size:${width}mm ${pageHeight};margin:${margin}}@media print{
    body[data-print-paper]{width:100%;margin:0;font-size:8px}
    body[data-print-paper]>header{gap:4px;padding:0 0 2mm;margin:0 0 2mm}
    body[data-print-paper]>header>div{width:100%}
    body[data-print-paper]>main{width:100%;max-width:none;margin:0;padding:0;overflow:visible}
    body[data-print-paper] h1{font-size:14px}
    body[data-print-paper] h2{font-size:10px}
    body[data-print-paper] .report-table,
    body[data-print-paper] .data-table{width:100%;table-layout:fixed}
    body[data-print-paper] .report-table th,
    body[data-print-paper] .report-table td,
    body[data-print-paper] .data-table th,
    body[data-print-paper] .data-table td{padding:2px 1px;font-size:${tableFontSize};overflow-wrap:anywhere;white-space:normal}
    body[data-print-paper] .dashboard-grid{grid-template-columns:1fr}
    body[data-print-paper] .sale-invoice-pair{display:block;height:auto;min-height:0;overflow:visible;break-after:page;page-break-after:always}
    body[data-print-paper] .sale-invoice-pair:last-child{break-after:auto;page-break-after:auto}
    body[data-print-paper] .sale-invoice-pair>.sale-invoice{min-height:0;overflow:visible}
    body[data-print-paper] .sale-invoice-header{grid-template-columns:1fr;gap:5px;padding-bottom:5px}
    body[data-print-paper] .sale-invoice-company{gap:6px}
    body[data-print-paper] .sale-invoice-company .report-company-logo{width:34px;height:34px;flex-basis:34px}
    body[data-print-paper] .sale-invoice-heading{text-align:left}
    body[data-print-paper] .sale-invoice-heading h1{font-size:16px}
    body[data-print-paper] .sale-invoice-meta,
    body[data-print-paper] .sale-invoice--payment-receipt .sale-invoice-meta{grid-template-columns:1fr;gap:4px;margin:6px 0}
    body[data-print-paper] .sale-invoice-meta-card{min-height:0;padding:5px}
    body[data-print-paper] .sale-invoice-table th,
    body[data-print-paper] .sale-invoice-table td{padding:3px 2px;font-size:${tableFontSize};white-space:normal}
    body[data-print-paper] .sale-invoice-summary{display:block;margin:6px 0}
    body[data-print-paper] .sale-invoice-totals,
    body[data-print-paper] .sale-payment-balance{width:100%}
    body[data-print-paper] .sale-invoice-signature{margin-top:8px}
    body[data-print-paper] .sale-payment-signatures{grid-template-columns:1fr;gap:4px}
    body[data-print-paper] .purchase-voucher-heading{align-items:flex-start;flex-direction:column;gap:5px}
    body[data-print-paper] .purchase-voucher-meta{grid-template-columns:1fr;gap:4px;margin:6px 0}
    body[data-print-paper] .purchase-voucher .purchase-voucher-table th,
    body[data-print-paper] .purchase-voucher .purchase-voucher-table td{padding:3px 2px;font-size:${tableFontSize}}
    body[data-print-paper] .purchase-voucher .signature-row{flex-wrap:wrap;gap:4mm;margin-top:7mm}
    body[data-print-paper] .cash-receipt-sheet{display:block;width:100%;height:auto;overflow:visible;break-after:auto;page-break-after:auto}
    body[data-print-paper] .cash-receipt-grid-viewport{overflow:visible}
    body[data-print-paper] .cash-receipt-grid{display:block;height:auto;transform:none}
    body[data-print-paper] .cash-receipt-card{display:block;min-height:0;overflow:visible;margin:0 0 5mm;break-inside:auto;page-break-inside:auto}
    body[data-print-paper] .cash-receipt-sheet--single .cash-receipt-card{grid-column:auto;grid-row:auto}
    body[data-print-paper] .cash-receipt-card:not(:last-child){break-after:page;page-break-after:always}
    body[data-print-paper] .stock-card-page{min-height:0;break-after:page;page-break-after:always}
    body[data-print-paper] .stock-card-page:last-child{break-after:auto;page-break-after:auto}
  }`;
}
async function openReportPreview() {
  const title = currentReportTitle();
  const modal = document.createElement('div');
  modal.className = 'report-modal';
  modal.innerHTML = `<section class="report-dialog"><div class="report-dialog-heading"><div><h2>Aperçu du rapport</h2><p>${escapeHtml(title)}</p></div><button type="button" data-report-close aria-label="Fermer">×</button></div><div class="report-preview"><header><h1>${escapeHtml(title)}</h1><p><strong>${escapeHtml(sessionUser?.enterprise_name || 'ALBA-GEST')}</strong> · ${escapeHtml(currentReportBranch())}</p><p>Édité le ${new Date().toLocaleString('fr-FR')}</p></header></div><div class="report-dialog-actions"><button type="button" data-report-close>Fermer</button><button type="button" data-report-action="print">Imprimer</button><button type="button" data-report-action="pdf">Exporter en PDF</button><button type="button" data-report-action="excel">Exporter vers Excel</button></div></section>`;
  const preview=modal.querySelector('.report-preview');
  try {
    preview.insertAdjacentHTML('beforeend', await cloneReportContent());
    const previewLogoPath = sessionUser?.enterprise_logo;
    if (previewLogoPath) {
      const logo = document.createElement('img');
      logo.className = 'report-company-logo';
      logo.src = companyImageUrl(previewLogoPath);
      logo.alt = `Logo ${sessionUser.enterprise_name || 'entreprise'}`;
      modal.querySelector('.report-preview header')?.prepend(logo);
    }
    document.body.appendChild(modal);
  } catch (error) {
    showToast(error.message);
  }
}
async function reportRowsForExcel() {
  const clone = new DOMParser().parseFromString(await cloneReportContent(), 'text/html');
  clone.querySelectorAll('[hidden], .report-toolbar, .filter-bar, button, input, select, textarea').forEach(node => node.remove());
  addReportTableTotals(clone);
  const rows = [[currentReportTitle()], [`${sessionUser?.enterprise_name || 'ALBA-GEST'} · ${currentReportBranch()}`], [`Édité le ${new Date().toLocaleString('fr-FR')}`], []];
  clone.querySelectorAll('.stat-card').forEach(card => rows.push([card.querySelector('.stat-label')?.textContent.trim() || '', card.querySelector('.stat-value')?.textContent.trim() || '']));
  clone.querySelectorAll('table').forEach((table, tableIndex) => {
    if (tableIndex) rows.push([]);
    const headers = [...table.querySelectorAll('thead th')];
    const hiddenIndices = headers.map((cell, index) => /^(actions?|bon|utilisateur|caissier|préparé par|créé par|nom de l’utilisateur)$/i.test(cell.textContent.trim()) ? index : -1).filter(index => index >= 0);
    rows.push(headers.filter((_, index) => !hiddenIndices.includes(index)).map(cell => cell.textContent.trim()));
    table.querySelectorAll('tbody tr').forEach(row => rows.push([...row.cells].filter((_, index) => !hiddenIndices.includes(index)).map(cell => cell.textContent.trim().replace(/\s+/g, ' '))));
  });
  return rows.length > 4 ? rows : [...rows, ...clone.innerText.split('\n').map(line => [line.trim()]).filter(row => row[0])];
}
async function exportReportExcel() {
  try {
    const rows=await reportRowsForExcel();
    const csv = rows.map(row => row.map(value => `"${String(value ?? '').replace(/"/g, '""')}"`).join(';')).join('\r\n');
    const blob = new Blob(['\ufeff', csv], {type:'text/csv;charset=utf-8'});
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${currentReportTitle().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').toLowerCase() || 'rapport'}.csv`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  } catch (error) {
    showToast(error.message);
  }
}
async function printCurrentReport(title = currentReportTitle(), sourceHtml = null) {
  const printWindow = window.open('', '_blank');
  if (!printWindow) { showToast('Autorisez les fenêtres contextuelles pour imprimer le rapport.'); return; }
  try {
    const content = sourceHtml ?? await cloneReportContent();
    printReportInWindow(printWindow, title, content, '', reportPageOrientation(content));
  } catch (error) {
    if (!printWindow.closed) printWindow.close();
    showToast(error.message);
  }
}
async function exportCurrentReportPdf(title = currentReportTitle(), sourceHtml = null) {
  try {
    const clone = new DOMParser().parseFromString(sourceHtml ?? await cloneReportContent(), 'text/html');
    const tables = [...clone.querySelectorAll('table')].map(table => ({
      headers: [...table.querySelectorAll('thead th')].map(cell => cell.textContent.trim()),
      rows: [...table.querySelectorAll('tbody tr')].filter(row => !row.hidden).map(row => [...row.cells].flatMap(cell => [cell.textContent.trim().replace(/\s+/g, ' '), ...Array(Math.max(0, cell.colSpan - 1)).fill('')]))
    })).filter(table => table.headers.length > 0);
    if (!tables.length) throw new Error('Aucun tableau de données à exporter en PDF.');
    const orientation = Math.max(...tables.map(table => table.headers.length)) >= 6 ? 'L' : 'P';
    const branchId = activeBranchId || (currentViewName === 'stock' ? document.getElementById('stock-branch')?.value : '');
    const response = await fetch('../backend/public/pdf-report.php', {
      method: 'POST',
      headers: {'Content-Type': 'application/json'},
      credentials: 'include',
      body: JSON.stringify({title, succursale_id: branchId || null, orientation, tables})
    });
    if (!response.ok) {
      const result = await readJson(response);
      throw new Error(result.message || 'Génération du PDF impossible.');
    }
    const blob = await response.blob();
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = `${title.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '').toLowerCase() || 'rapport'}.pdf`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  } catch (error) {
    showToast(error.message);
  }
}
function configureStockWorkspace() {
  const productPanel = document.getElementById('stock-rows')?.closest('section');
  const categoryPanel = document.getElementById('category-admin-panel');
  if (!productPanel || !categoryPanel) return;
  productPanel.classList.remove('panel');
  productPanel.classList.add('stock-products-workspace');
  const stockRows = document.getElementById('stock-rows');
  const stockTable = stockRows.closest('table');
  const stockTableWrap = stockTable?.parentElement;
  const productHeader = productPanel.querySelector('.panel-header');
  if (stockTable && stockTableWrap && productHeader) {
    stockTable.classList.add('stock-product-cards');
    stockTable.querySelector('thead')?.setAttribute('hidden', '');
    const categoryFilter = document.createElement('select');
    categoryFilter.className = 'select-field stock-category-filter';
    categoryFilter.id = 'stock-category-filter';
    categoryFilter.setAttribute('aria-label', 'Filtrer par catégorie');
    categoryFilter.innerHTML = '<option value="">Toutes les catégories</option>';
    productPanel.querySelector('.filter-bar')?.insertBefore(categoryFilter, document.getElementById('stock-branch'));
    const statusFilters = document.createElement('div');
    statusFilters.className = 'stock-status-filters';
    statusFilters.setAttribute('aria-label', 'Filtrer par état du stock');
    statusFilters.innerHTML = '<button type="button" class="active" data-stock-filter="all">Tous</button><button type="button" data-stock-filter="available">En stock</button><button type="button" data-stock-filter="low">Stock bas</button><button type="button" data-stock-filter="empty">Rupture</button>';
    productHeader.after(statusFilters);
    const browser = document.createElement('div');
    browser.className = 'stock-browser-grid';
    const productList = document.createElement('div');
    productList.className = 'stock-product-list';
    const details = document.createElement('aside');
    details.className = 'stock-product-details';
    details.id = 'stock-product-details';
    details.setAttribute('aria-live', 'polite');
    details.innerHTML = '<p class="kicker">SÉLECTION</p><h2>Fiche produit</h2><p class="stock-details-empty">Sélectionnez un produit pour consulter son stock.</p>';
    stockTableWrap.before(browser);
    productList.append(stockTableWrap);
    browser.append(productList, details);
    statusFilters.addEventListener('click', event => {
      const button = event.target.closest('[data-stock-filter]');
      if (!button) return;
      stockStateFilter = button.dataset.stockFilter;
      statusFilters.querySelectorAll('[data-stock-filter]').forEach(option => option.classList.toggle('active', option === button));
      renderStockRows();
    });
    productList.addEventListener('click', event => {
      const selectButton = event.target.closest('[data-select-stock-product]');
      if (selectButton) {
        selectedStockProductId = Number(selectButton.dataset.selectStockProduct);
        renderStockRows();
        return;
      }
      if (event.target.closest('button, a')) return;
      const card = event.target.closest('[data-stock-product-id]');
      if (!card) return;
      selectedStockProductId = Number(card.dataset.stockProductId);
      renderStockRows();
    });
    categoryFilter.addEventListener('change', renderStockRows);
  }
  productPanel.dataset.stockSectionPanel = 'products';
  categoryPanel.dataset.stockSectionPanel = 'categories';
  categoryPanel.hidden = true;
  const supplierPanel = document.createElement('section');
  supplierPanel.className = 'panel';
  supplierPanel.dataset.stockSectionPanel = 'suppliers';
  supplierPanel.hidden = true;
  supplierPanel.innerHTML = `<div class="panel-header"><div><h2>Gestion des fournisseurs</h2><p class="panel-subtitle">Fournisseurs enregistrés pour votre entreprise</p></div><button class="primary-button" type="button" data-create-supplier>+ Créer un fournisseur</button></div><div style="overflow:auto"><table class="data-table"><thead><tr><th>Nom</th><th>Contact</th><th>Adresse électronique</th><th>Téléphone</th><th>Actions</th></tr></thead><tbody id="supplier-rows"><tr><td colspan="5">Chargement…</td></tr></tbody></table></div>`;
  const purchasePanel = document.createElement('section');
  purchasePanel.className = 'panel';
  purchasePanel.dataset.stockSectionPanel = 'procurement';
  purchasePanel.hidden = true;
  purchasePanel.innerHTML = `<div class="panel-header"><div><h2>Approvisionnements</h2><p class="panel-subtitle">Entrées et sorties appliquées au stock</p></div><button type="button" class="movement-report-button" data-stock-movement-report>Fiche de stock</button><button class="primary-button" type="button" data-create-purchase>+ Nouvel approvisionnement</button></div><div class="dashboard-grid procurement-summary"><article class="stat-card"><span class="stat-label">Quantités entrées (validées)</span><div class="stat-value" id="purchase-total-in">0</div></article><article class="stat-card"><span class="stat-label">Quantités sorties (validées)</span><div class="stat-value" id="purchase-total-out">0</div></article><article class="stat-card"><span class="stat-label">Solde net</span><div class="stat-value" id="purchase-balance">0</div></article></div><div style="overflow:auto"><table class="data-table"><thead><tr><th>Référence</th><th>Motif</th><th>Date</th><th>Quantité</th><th>Quantité sortie</th><th>Quantité entrée</th><th>Solde du lot</th><th>Total</th><th>Statut</th><th>Bon</th></tr></thead><tbody id="purchase-rows"><tr><td colspan="10">Chargement…</td></tr></tbody></table></div>`;
  purchasePanel.querySelector('[data-stock-movement-report]').textContent = 'Afficher fiche de stock';
  const tabs = document.createElement('div');
  tabs.className = 'filter-bar stock-section-tabs';
  const sections = [
    ['products', 'Produits', 'voir_stock'],
    ['categories', 'Catégories', 'voir_stock'],
    ['suppliers', 'Fournisseurs', 'voir_fournisseurs'],
    ['procurement', 'Approvisionnements', 'voir_approvisionnements']
  ].filter(([, , requirement]) => accessRequirementAllowed(requirement, sessionUser));
  tabs.innerHTML = sections.map(([key, label], index) => `<button type="button" class="text-button${index === 0 ? ' active' : ''}" data-stock-section="${key}">${label}</button>`).join('');
  productPanel.before(tabs);
  categoryPanel.after(supplierPanel, purchasePanel);
}
function selectStockSection(sectionName) {
  document.querySelectorAll('[data-stock-section-panel]').forEach(panel => { panel.hidden = panel.dataset.stockSectionPanel !== sectionName; });
  document.querySelectorAll('[data-stock-section]').forEach(button => button.classList.toggle('active', button.dataset.stockSection === sectionName));
  renderModuleNavigation();
  filterCurrentReport();
}
// Les droits reçus dans la session sont utilisés pour afficher seulement les écrans autorisés.
function permissionList(user = sessionUser) {
  let permissions = user?.permissions ?? [];
  if (typeof permissions === 'string') { try { permissions = JSON.parse(permissions); } catch { permissions = []; } }
  if (!Array.isArray(permissions)) return [];
  // Compatibilité avec les anciens rôles qui stockaient le groupe "stock" tel quel.
  if (permissions.includes('stock') || (permissions.includes('voir_stock') && !permissions.includes('approvisionnement'))) permissions.push('voir_stock', 'modifier_stock', 'creer_produit', 'modifier_produit', 'supprimer_produit', 'voir_succursales', 'voir_fournisseurs', 'creer_fournisseurs', 'modifier_fournisseurs', 'supprimer_fournisseurs', 'voir_approvisionnements', 'creer_approvisionnements');
  if (permissions.includes('vente')) permissions.push('voir_ventes', 'creer_ventes', 'modifier_ventes');
  if (permissions.includes('caisse')) permissions.push('voir_caisse', 'creer_caisse', 'modifier_caisse', 'supprimer_caisse');
  if (permissions.includes('comptabilite')) permissions.push('voir_comptabilite', 'creer_comptabilite', 'modifier_comptabilite');
  if (permissions.includes('clients')) permissions.push('voir_clients', 'gerer_clients');
  if (permissions.includes('creer_approvisionnements')) permissions.push('creer_fournisseurs');
  return [...new Set(permissions)];
}
function moduleForPermission(permission) {
  if (permission === 'voir_risques_stock') return 'stock_risk';
  if (['voir_stock', 'modifier_stock', 'stock', 'creer_produit', 'modifier_produit', 'supprimer_produit', 'voir_fournisseurs', 'creer_fournisseurs', 'modifier_fournisseurs', 'supprimer_fournisseurs', 'gerer_unites_mesure', 'voir_transferts', 'creer_transferts'].includes(permission)) return 'stock';
  if (permission === 'approvisionnement' || permission.endsWith('_approvisionnements')) return 'approvisionnements';
  if (permission.endsWith('_transferts')) return 'stock';
  if (permission.endsWith('_ventes')) return 'ventes';
  if (permission.endsWith('_caisse')) return 'caisse';
  if (permission.endsWith('_comptabilite')) return 'comptabilite';
  if (['gerer_utilisateurs', 'gerer_roles', 'voir_roles'].includes(permission)) return 'utilisateurs';
  if (permission === 'voir_rapports') return 'rapports';
  if (['voir_succursales', 'gerer_succursales', 'voir_clients', 'gerer_clients'].includes(permission) || permission.endsWith('_clients')) return 'administration';
  return null;
}
function moduleForRoleGroup(group) {
  const modules = {
    vente: 'ventes',
    caisse: 'caisse',
    stock: 'stock',
    gestion_risque_stock: 'stock_risk',
    approvisionnement: 'approvisionnements',
    voir_clients: 'administration',
    gerer_clients: 'administration',
    demandes: 'administration',
    comptabilite: 'comptabilite',
  };
  return modules[group] || null;
}
function isRoleGroupModuleEnabled(group) {
  const module = moduleForRoleGroup(group);
  return module === null || (Array.isArray(sessionUser?.modules_autorises) && sessionUser.modules_autorises.includes(module));
}
function hasAccess(permission, user = sessionUser) {
  const permissions = permissionList(user);
  if (!permissions.includes('*') && !permissions.includes(permission)) return false;
  const module = moduleForPermission(permission);
  const enabledModules = user?.modules_autorises;
  return module === null || (Array.isArray(enabledModules) && enabledModules.includes(module));
}
function hasAnyAccess(...permissions) { return permissions.some(permission => hasAccess(permission)); }
function canManageRequestsInModule(module) {
  return Boolean((sessionUser?.is_company_admin || sessionUser?.is_branch_admin)
    && Array.isArray(sessionUser?.modules_autorises)
    && sessionUser.modules_autorises.includes(module));
}
function accessRequirementAllowed(requirement, user) {
  if (requirement === 'session') return Boolean(user);
  if (requirement === 'company_admin') return Boolean(user?.is_company_admin);
  if (requirement === 'branch_admin') return Boolean(user?.is_branch_admin);
  if (requirement === 'branch_requests') return Boolean(user?.is_company_admin || user?.is_branch_admin);
  if (requirement === '*') return permissionList(user).includes('*');
  return hasAccess(requirement, user);
}
function applyAccessVisibility(element, user, requirement = element.dataset.access) {
  const requiredEnterpriseModule = element.dataset.enterpriseModule;
  const enterpriseModules = user?.modules_autorises;
  const enterpriseModuleAllowed = !requiredEnterpriseModule
    || (Array.isArray(enterpriseModules) && enterpriseModules.includes(requiredEnterpriseModule));
  const allowed = enterpriseModuleAllowed && requirement.split('|').some(permission => accessRequirementAllowed(permission, user));
  element.hidden = !allowed;
  element.style.display = allowed ? '' : 'none';
}
function renderMobilePrimaryNavigation() {
  if (!mobilePrimaryNavigation) return;
  const items = [...document.querySelectorAll('.sidebar .nav-item[data-view]')]
    .filter(item => !item.hidden && item.style.display !== 'none');
  mobilePrimaryNavigation.replaceChildren(...items.map(item => {
    const clone = item.cloneNode(true);
    clone.hidden = false;
    clone.style.display = '';
    return clone;
  }));
  mobilePrimaryNavigation.hidden = !items.length;
  mobilePrimaryNavigation.scrollLeft = 0;
  window.translateInterface?.(mobilePrimaryNavigation);
}
function applyViewAccess(viewName, user) {
  const accessRules = {
    dashboard: [['#dash-low-stock', 'voir_stock']],
    cash: [['[data-cash-debt-open]', 'modifier_caisse']],
    accounting: [
      ['[data-account-entry-open]', 'creer_comptabilite'],
      ['[data-account-create-open]', 'modifier_comptabilite'],
    ],
    stock: [
      ['[data-create-category]', 'modifier_stock'],
      ['[data-toggle-categories]', 'modifier_stock'],
      ['[data-create-supplier]', 'creer_fournisseurs'],
      ['[data-create-purchase]', 'creer_approvisionnements'],
      ['[data-stock-movement-report]', 'voir_stock|voir_approvisionnements'],
      ['[data-create-unit]', 'company_admin'],
    ],
    'stock-risk': [
      ['[data-risk-create-order]', 'creer_approvisionnements'],
    ],
    users: [
      ['#user-rows', 'gerer_utilisateurs'],
      ['#role-list', 'voir_roles|gerer_roles'],
      ['[data-create-role]', 'gerer_roles'],
    ],
    settings: [
      ['#company-profile-panel', 'company_admin'],
      ['#service-sales-company-panel', 'company_admin'],
      ['#service-sales-branch-panel', 'branch_admin'],
    ],
  };
  for (const [selector, requirement] of accessRules[viewName] || []) {
    container.querySelectorAll(selector).forEach(element => {
      const target = selector === '#dash-low-stock'
        ? element.closest('.panel')
        : selector === '#user-rows'
          ? element.closest('section')
          : selector === '#role-list'
            ? element.closest('aside')
            : element;
      if (target) applyAccessVisibility(target, user, requirement);
    });
  }
  if (viewName === 'dashboard') {
    container.querySelectorAll('.dashboard-grid .stat-card').forEach(card => {
      const requirement = card.querySelector('#dash-sales') ? 'voir_ventes' : 'voir_stock';
      applyAccessVisibility(card, user, requirement);
    });
  }
  if (viewName === 'stock') {
    container.querySelectorAll('[data-stock-section]').forEach(button => {
      const sectionPermissions = {
        products: 'voir_stock',
        categories: 'voir_stock',
        suppliers: 'voir_fournisseurs',
        procurement: 'voir_approvisionnements',
      };
      const requirement = sectionPermissions[button.dataset.stockSection];
      if (requirement) applyAccessVisibility(button, user, requirement);
    });
  }
  const actionPermissions = {
    stock: 'creer_produit',
    procurement: 'creer_approvisionnements',
    sales: 'creer_ventes',
    cash: 'creer_caisse',
    users: 'gerer_utilisateurs',
    branches: 'gerer_succursales',
    clients: 'gerer_clients',
  };
  const actionPermission = actionPermissions[viewName];
  if (actionPermission && action.textContent.trim()) applyAccessVisibility(action, user, actionPermission);
}
function applyMenuAccess(user) {
  document.querySelectorAll('.nav-item[data-access]').forEach(item => {
    applyAccessVisibility(item, user);
  });
  document.querySelectorAll('[data-nav-section]').forEach(heading => {
    let sibling = heading.nextElementSibling;
    let hasVisibleItem = false;
    while (sibling && !sibling.matches('[data-nav-section]')) {
      const isVisibleNavItem = sibling.matches('.nav-item') && !sibling.hasAttribute('hidden') && sibling.style.display !== 'none';
      if (isVisibleNavItem) hasVisibleItem = true;
      sibling = sibling.nextElementSibling;
    }
    if (hasVisibleItem) {
      heading.removeAttribute('hidden');
      heading.style.display = '';
    } else {
      heading.setAttribute('hidden', 'hidden');
      heading.style.display = 'none';
    }
  });
  renderMobilePrimaryNavigation();
}
const apiUrl = resource => `../backend/public/api.php?resource=${encodeURIComponent(resource)}`;
async function fetchStockSummary(branchId) {
  const selectedBranchId = arguments.length ? branchId : activeBranchId;
  const query = new URLSearchParams({action:'summary'});
  if (selectedBranchId) query.set('succursale_id', selectedBranchId);
  const response = await fetch(`../backend/public/stock.php?${query}`, {credentials:'include'});
  const result = await readJson(response);
  if (!response.ok || !result.success) throw new Error(result.message || 'Chargement du résumé de stock impossible.');
  return result.data;
}
const escapeHtml = value => String(value ?? '').replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
function addPhoneNormalizationHints(container) {
  container.querySelectorAll('input[name="phone"], input[name="telephone"], #new-supplier-phone').forEach(input => {
    const label = input.closest('label');
    if (!label || label.querySelector('small')) return;
    const hint = document.createElement('small');
    hint.textContent = 'Si le numéro commence par 0, il sera enregistré avec +243 à la place du premier 0.';
    input.after(hint);
  });
}
function companyImageUrl(path) {
  return path ? new URL(`../${String(path).replace(/^\/+/, '')}`, window.location.href).href : '';
}
function setCompanyImagePreview(image, path) {
  if (!image) return;
  image.src = companyImageUrl(path);
  image.hidden = !path;
}
function previewSelectedImage(input, image) {
  if (!input?.files?.[0] || !image) return;
  image.src = URL.createObjectURL(input.files[0]);
  image.hidden = false;
}
function companyLogoMarkup() {
  const path = sessionUser?.enterprise_logo;
  return path ? `<img class="report-company-logo" src="${escapeHtml(companyImageUrl(path))}" alt="Logo ${escapeHtml(sessionUser.enterprise_name || 'entreprise')}">` : '';
}
async function readJson(response) {
  const raw = await response.text();
  try { return JSON.parse(raw); }
  catch {
    const detail = raw.replace(/<[^>]*>/g, ' ').replace(/&(?:nbsp|lt|gt|amp|quot);/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 220);
    throw new Error(`Le serveur a renvoyé une erreur au lieu du JSON (HTTP ${response.status}). ${detail || 'Vérifiez les journaux PHP.'}`);
  }
}
async function apiGet(resource, branchId) {
  const selectedBranchId = arguments.length > 1 ? branchId : activeBranchId;
  const scopedBranchId = branchScopedResources.has(resource) ? selectedBranchId : '';
  const endpoint = resource === 'stocks' ? `../backend/public/stock.php${scopedBranchId ? `?succursale_id=${encodeURIComponent(scopedBranchId)}` : ''}` : `${apiUrl(resource)}${scopedBranchId ? `&succursale_id=${encodeURIComponent(scopedBranchId)}` : ''}`;
  const response = await fetch(endpoint, {credentials:'include'});
  const result = await readJson(response);
  if (!response.ok || !result.success) throw new Error(result.message || 'Chargement impossible.');
  return result.data;
}
function serviceSalesAllowedForActiveBranch(settings) {
  const allowedBranches = settings.branches?.filter(branch => branch.service_sales_allowed) || [];
  return activeBranchId
    ? allowedBranches.some(branch => Number(branch.succursale_id) === Number(activeBranchId))
    : allowedBranches.length > 0;
}
async function loadServiceSalesSettings() {
  const response = await fetch('../backend/public/auth.php?action=service-sales-settings', {credentials:'include'});
  const result = await readJson(response);
  if (!response.ok || !result.success) throw new Error(result.message || 'Chargement des paramètres de vente de services impossible.');
  const settings = result.data;
  const companyToggle = document.querySelector('#company-service-sales-form [name="enterprise_enabled"]');
  const branchToggle = document.querySelector('#branch-service-sales-form [name="branch_enabled"]');
  if (companyToggle) companyToggle.checked = Boolean(settings.enterprise_enabled);
  if (branchToggle) branchToggle.checked = Boolean(settings.branches?.find(branch => branch.is_current)?.branch_enabled);
  const serviceSaleButton = currentViewName === 'sales' ? container.querySelector('[data-new-service-sale]') : null;
  if (serviceSaleButton) {
    serviceSaleButton.hidden = !hasAccess('creer_ventes') || !serviceSalesAllowedForActiveBranch(settings);
  }
  return settings;
}
const PAGE_SIZE_OPTIONS = [5, 10, 20, 25, 100];
let PAGE_SIZE = PAGE_SIZE_OPTIONS.includes(Number(localStorage.getItem('alba-stock-page-size')))
  ? Number(localStorage.getItem('alba-stock-page-size'))
  : 10;
const paginationLoaders = new Map();
const reportRowLoaders = new Map();
async function apiGetPage(resource, page, branchId) {
  const endpoint = new URL(resource === 'stocks' ? '../backend/public/stock.php' : apiUrl(resource), window.location.href);
  const selectedBranchId = arguments.length > 2 ? branchId : activeBranchId;
  if (branchScopedResources.has(resource) && selectedBranchId) endpoint.searchParams.set('succursale_id', selectedBranchId);
  else if (resource !== 'stocks') endpoint.searchParams.set('resource', resource);
  endpoint.searchParams.set('page', String(page));
  endpoint.searchParams.set('per_page', String(PAGE_SIZE));
  const response = await fetch(endpoint, {credentials:'include'});
  const result = await readJson(response);
  if (!response.ok || !result.success) throw new Error(result.message || 'Chargement impossible.');
  return {rows:result.data || [], summary:result.summary || [], pagination:result.pagination || {page, per_page:PAGE_SIZE, total:(result.data || []).length, pages:1}};
}
function showPagination(body, key, info, onPage, loadReportRows = null) {
  if (!body) return;
  if (body.id === 'pending-sale-rows') labelSaleInvoiceButtons(body);
  const resultTable = body.closest('table');
  if (resultTable && resultTable.classList.contains('data-table')) addReportTableTotals(resultTable.parentElement);
  let controls = document.querySelector(`[data-list-pagination="${key}"]`);
  if (!controls) {
    controls = document.createElement('nav');
    controls.className = 'list-pagination';
    controls.dataset.listPagination = key;
    (body.closest('table')?.parentElement || body)?.insertAdjacentElement('afterend', controls);
  }
  if (!controls) return;
  const page = Number(info?.page || 1), pages = Number(info?.pages || 1), total = Number(info?.total || 0);
  paginationLoaders.set(key, onPage);
  if (body.id && loadReportRows) reportRowLoaders.set(body.id, loadReportRows);
  controls.innerHTML = `<span>Page ${page} sur ${pages} · ${total.toLocaleString('fr-FR')} résultat${total === 1 ? '' : 's'}</span><div><label class="pagination-size">Lignes par page<select data-page-size-key="${key}">${PAGE_SIZE_OPTIONS.map(size => `<option value="${size}"${PAGE_SIZE === size ? ' selected' : ''}>${size}</option>`).join('')}</select></label><button type="button" data-page-key="${key}" data-page="${page - 1}" ${page <= 1 ? 'disabled' : ''}>&#8249; Précédent</button><button type="button" data-page-key="${key}" data-page="${page + 1}" ${page >= pages ? 'disabled' : ''}>Suivant &#8250;</button></div>`;
}
let stockData = {products:[], stocks:[], categories:[], branches:[], units:[], summary:[]};
let selectedStockProductId = null;
let stockStateFilter = 'all';
let unitManagerModal = null;
let refreshUnitManager = null;
let roleData = [];
let userData = [];
const permissionLabels = {
  voir_ventes:'Consulter les ventes', creer_ventes:'Créer des ventes', modifier_ventes:'Modifier les ventes', supprimer_ventes:'Supprimer les ventes',
  voir_caisse:'Consulter la caisse', creer_caisse:'Créer une caisse', modifier_caisse:'Gérer la caisse', supprimer_caisse:'Supprimer une caisse',
  voir_stock:'Consulter le stock', voir_risques_stock:'Gestion des risques de stock', modifier_stock:'Ajuster les quantités', creer_produit:'Créer des produits', modifier_produit:'Modifier les produits', supprimer_produit:'Supprimer des produits', voir_fournisseurs:'Consulter les fournisseurs', creer_fournisseurs:'Créer des fournisseurs', modifier_fournisseurs:'Modifier les fournisseurs', supprimer_fournisseurs:'Supprimer des fournisseurs', voir_approvisionnements:'Consulter les approvisionnements', creer_approvisionnements:'Créer des approvisionnements', voir_comptabilite:'Consulter la comptabilité', supprimer_caisse:'Supprimer une caisse'
};
async function loadRoleList(page = 1) {
  const list = document.getElementById('role-list'); if (!list) return;
  try {
    const pageResult = await apiGetPage('roles', page);
    const roles = pageResult.rows;
    roleData = roles;
    list.innerHTML = roles.length ? roles.map(role => {
      let permissions = role.permissions;
      if (typeof permissions === 'string') { try { permissions = JSON.parse(permissions); } catch { permissions = []; } }
      const labels = Array.isArray(permissions) && permissions.includes('*') ? ['Accès complet'] : (Array.isArray(permissions) ? permissions.filter(permission => {
        const module = moduleForRoleGroup(permission) || moduleForPermission(permission);
        return module === null || sessionUser?.modules_autorises?.includes(module);
      }).map(permission => permissionLabels[permission]).filter(Boolean) : []);
      const actions = hasAccess('gerer_roles') && canSelectCompanyBranches() ? `<div class="user-action-group"><button class="user-action-button user-action-edit" title="Modifier le rôle" aria-label="Modifier le rôle ${escapeHtml(role.role_name)}" data-role-edit="${Number(role.role_id)}"><span aria-hidden="true">✎</span> Modifier</button><button class="user-action-button user-action-delete" title="Supprimer le rôle" aria-label="Supprimer le rôle ${escapeHtml(role.role_name)}" data-role-delete="${Number(role.role_id)}"><span aria-hidden="true">×</span> Supprimer</button></div>` : '';
      return `<div class="permission"><strong>${escapeHtml(role.role_name)}</strong><small>${escapeHtml(labels.join(' · ') || 'Aucun droit attribué')}</small>${actions}</div>`;
    }).join('') : '<p class="empty-note">Aucun rôle défini. Créez un rôle pour commencer.</p>';
    showPagination(list, 'roles', pageResult.pagination, loadRoleList);
  } catch (error) { list.innerHTML = `<p class="empty-note">${escapeHtml(error.message)}</p>`; }
}
function showLoadError(id, error, columns = 1) {
  const target = document.getElementById(id); if (target) target.innerHTML = `<tr><td colspan="${columns}">${escapeHtml(error.message)}</td></tr>`;
}
const dateLabel = value => value ? new Date(String(value).replace(' ', 'T')).toLocaleString('fr-FR') : '—';
const moneyLabel = value => Number(value || 0).toLocaleString('fr-FR', {minimumFractionDigits:2, maximumFractionDigits:2});
const moneyCurrencyLabel = (value, currency) => `${moneyLabel(value)} ${String(currency || '').trim()}`.trim();
const currencyTotalsLabel = rows => {
  const totals = new Map();
  rows.forEach(row => {
    const balances = Array.isArray(row.currency_totals) && row.currency_totals.length ? row.currency_totals : [row];
    balances.forEach(balance => {
      const currency = balance.monais || 'Monnaie inconnue';
      totals.set(currency, (totals.get(currency) || 0) + Number(balance.total_amount || 0));
    });
  });
  return [...totals].map(([currency, total]) => moneyCurrencyLabel(total, currency)).join(' · ') || moneyCurrencyLabel(0, '');
};
const saleCurrencyBalances = sale => Array.isArray(sale.currency_totals) && sale.currency_totals.length ? sale.currency_totals : [sale];
const salePaidCurrencyBalances = sale => Array.isArray(sale.paid_currency_totals) && sale.paid_currency_totals.length
  ? sale.paid_currency_totals
  : saleCurrencyBalances(sale).filter(balance => Number(balance.amount_paid || 0) > 0).map(balance => ({monais:balance.monais,amount_paid:balance.amount_paid}));
const saleCurrencyDueBalances = sale => {
  const paidByCurrency = new Map(salePaidCurrencyBalances(sale).map(balance => [String(balance.monais || '').trim().toUpperCase(), Number(balance.amount_paid || 0)]));
  return saleCurrencyBalances(sale).map(balance => {
    const currency = String(balance.monais || '').trim().toUpperCase();
    const paid = paidByCurrency.has(currency) ? paidByCurrency.get(currency) : Number(balance.amount_paid || 0);
    return {monais:balance.monais, due:Math.max(0, Number(balance.total_amount || 0) - paid)};
  });
};
const saleCurrencyAmounts = (sale, field) => (field === 'amount_paid' ? salePaidCurrencyBalances(sale) : saleCurrencyBalances(sale))
  .map(balance => moneyCurrencyLabel(balance[field], balance.monais)).join(' · ');
const statusLabels = {
  PENDING:'En attente', PAID:'Payé', PARTIAL:'Partiellement payé', CANCELLED:'Annulé',
  RECEIVED:'Reçu', COMPLETED:'Terminé', OPEN:'Ouvert', CLOSED:'Fermé',
  APPROVED:'Approuvé', REJECTED:'Refusé', DRAFT:'Brouillon', VALIDATED:'Validé',
  ACTIVE:'Actif', INACTIVE:'Inactif', OUVERTE:'Ouverte', FERMEE:'Fermée',
  REMBOURSEE:'Remboursée', EN_ATTENTE:'En attente', APPROUVEE:'Approuvée',
  REFUSEE:'Refusée', BROUILLON:'Brouillon', VALIDEE:'Validée', ANNULEE:'Annulée'
};
const statusLabel = (value, overrides = {}) => {
  const key = String(value || '').toUpperCase();
  return overrides[key] || statusLabels[key] || value || '—';
};
const statusTone = value => {
  const key = String(value || '').toUpperCase();
  if (['PENDING', 'EN_ATTENTE', 'DRAFT', 'BROUILLON', 'CANCELLED', 'ANNULEE', 'REJECTED', 'REFUSEE', 'CLOSED', 'FERMEE', 'COMPLETED', 'INACTIVE', 'EXPIRED', 'LOW_STOCK', 'NOT_VALIDATED', 'NON_VALIDEE'].includes(key)) return 'danger';
  if (['PARTIAL', 'EN_COURS', 'IN_PROGRESS'].includes(key)) return 'warning';
  if (['PAID', 'RECEIVED', 'OPEN', 'OUVERTE', 'APPROVED', 'APPROUVEE', 'VALIDATED', 'VALIDEE', 'ACTIVE', 'REMBOURSEE'].includes(key)) return 'success';
  return 'warning';
};
const statusBadgeMarkup = (value, label = statusLabel(value)) => `<span class="status ${statusTone(value)}">${escapeHtml(label)}</span>`;
const saleStatusLabel = value => statusLabel(value, {PAID:'Payée', PARTIAL:'Partiellement payée', CANCELLED:'Annulée'});
const purchaseStatusLabel = value => statusLabel(value, {RECEIVED:'Validé', CANCELLED:'Annulé'});
function addUnitQuantity(totals, unit, quantity) {
  const amount = Number(quantity || 0);
  if (amount === 0) return;
  const unitLabel = unit || 'unité non précisée';
  totals.set(unitLabel, (totals.get(unitLabel) || 0) + amount);
}
function unitTotalsLabel(totals) {
  return [...totals].filter(([, quantity]) => quantity !== 0).map(([unit, quantity]) => `${quantity.toLocaleString('fr-FR')} ${unit}`).join(' · ') || 'Aucune quantité';
}
function quantityRowsLabel(rows) {
  const totals = new Map();
  rows.forEach(row => addUnitQuantity(totals, row.unit_abbreviation || row.unit_symbol || row.unit_name, row.quantity));
  return unitTotalsLabel(totals);
}
function setQuantitySummary(target, rows) {
  if (!target) return;
  target.textContent = quantityRowsLabel(rows);
  target.classList.add('quantity-by-unit');
}
function renderUserRow(user) {
  return `<tr><td>${escapeHtml(user.full_name || user.username)}</td><td>${escapeHtml(user.username)}</td><td>${escapeHtml(user.email || '—')}</td><td>${escapeHtml(user.role_name)}</td><td>${escapeHtml(user.branch_name || 'Entreprise mère')}</td><td><span class="status ${Number(user.is_active) ? 'success' : 'danger'}">${Number(user.is_active) ? 'Actif' : 'Inactif'}</span></td><td>${hasAccess('gerer_utilisateurs') ? `<div class="user-action-group"><button class="user-action-button user-action-edit" title="Modifier l’utilisateur" aria-label="Modifier ${escapeHtml(user.full_name || user.username)}" data-user-edit="${Number(user.user_id)}"><span aria-hidden="true">✎</span> Modifier</button><button class="user-action-button user-action-delete" title="Supprimer l’utilisateur" aria-label="Supprimer ${escapeHtml(user.full_name || user.username)}" data-user-delete="${Number(user.user_id)}"><span aria-hidden="true">×</span> Supprimer</button></div>` : '—'}</td></tr>`;
}
async function allUserRows() {
  const branch = activeBranchId ? `&succursale_id=${encodeURIComponent(activeBranchId)}` : '';
  const response = await fetch(`../backend/public/auth.php?action=list-users${branch}`, {credentials:'include'});
  const users = await readJson(response);
  if (!response.ok || !users.success) throw new Error(users.message || 'Chargement des utilisateurs impossible.');
  return users.data.length ? users.data.map(renderUserRow).join('') : '<tr><td colspan="7">Aucun utilisateur enregistré.</td></tr>';
}
async function loadUserRows(page = 1) {
  const body = document.getElementById('user-rows'); if (!body) return;
  try {
    const users = await readJson(await fetch(`../backend/public/auth.php?action=list-users&page=${page}&per_page=${PAGE_SIZE}`, {credentials:'include'}));
    if (!users.success) throw new Error(users.message || 'Chargement des utilisateurs impossible.');
    userData = users.data;
    body.innerHTML = users.data.length ? users.data.map(renderUserRow).join('') : '<tr><td colspan="7">Aucun utilisateur enregistré.</td></tr>';
    showPagination(body, 'users', users.pagination, loadUserRows, allUserRows);
  } catch (error) { showLoadError('user-rows', error, 7); }
}
async function loadSimpleRows(resource, bodyId, columns, renderRow, emptyLabel, page = 1) {
  const body = document.getElementById(bodyId); if (!body) return;
  try {
    const result = await apiGetPage(resource, page);
    const rows = result.rows;
    body.innerHTML = rows.length ? rows.map(renderRow).join('') : `<tr><td colspan="${columns}">${emptyLabel}</td></tr>`;
    showPagination(body, bodyId, result.pagination, nextPage => loadSimpleRows(resource, bodyId, columns, renderRow, emptyLabel, nextPage), async () => {
      const allRows = await apiGet(resource);
      return allRows.length ? allRows.map(renderRow).join('') : `<tr><td colspan="${columns}">${emptyLabel}</td></tr>`;
    });
  } catch (error) { showLoadError(bodyId, error, columns); }
}
async function openSaleClientForm(branchId,onSaved){
  const modal=document.createElement('div');modal.className='entity-modal';modal.innerHTML='<section class="entity-dialog sale-client-dialog"><h2>Ajouter un client</h2><form class="entity-form"><label class="full">Nom du client<input name="name" maxlength="100" required autofocus></label><label>Adresse électronique<input name="email" type="email" maxlength="100"></label><label>Téléphone<input name="phone" data-company-phone maxlength="20"></label><label class="full">Adresse<textarea name="address"></textarea></label><div class="entity-modal-actions full"><button type="button" class="modal-cancel">Annuler</button><button class="modal-submit">Enregistrer le client</button></div></form></section>';document.body.appendChild(modal);addPhoneNormalizationHints(modal);modal.querySelector('.modal-cancel').addEventListener('click',()=>modal.remove());modal.querySelector('form').addEventListener('submit',async event=>{event.preventDefault();const body=Object.fromEntries(new FormData(event.currentTarget));body.succursale_id=Number(branchId);try{const response=await fetch('../backend/public/auth.php?action=create-sale-client',{method:'POST',headers:{'Content-Type':'application/json'},credentials:'include',body:JSON.stringify(body)});const result=await readJson(response);if(!response.ok||!result.success)throw new Error(result.message||'Création du client impossible.');modal.remove();onSaved(result.data);showToast('Client ajouté à la vente.');}catch(error){showToast(error.message);}});
}
async function openSaleForm(sale = null) {
  if (sale ? !hasAccess('modifier_ventes') : !hasAccess('creer_ventes')) return;
  let serviceSettings=null;try{serviceSettings=await loadServiceSalesSettings();}catch(error){}
  const modal=document.createElement('div');modal.className='entity-modal';modal.innerHTML=`<section class="entity-dialog sale-dialog"><h2>${sale?'Modifier la facture':'Nouvelle vente'}</h2><p>Les lots ayant la date d’expiration la plus proche sont prélevés en premier.</p><form class="entity-form"><label>Référence de facture<input name="invoice_no" required><small>Générée automatiquement, modifiable si besoin.</small></label><label>Succursale<select name="succursale_id" required></select></label><label class="full">Client (facultatif)<select name="client_id"><option value="">Client comptoir</option></select></label><label class="full" data-counter-client-field>Nom du client comptoir<input name="client_comptoir_name" maxlength="100" autocomplete="off" required></label><div class="full sale-lines-wrap"><div class="sale-lines-heading"><strong>Produits vendus</strong><button type="button" data-sale-add-line>+ Ajouter un produit</button></div><div data-sale-lines></div></div><section class="full sale-lines-wrap" data-service-section hidden><div class="sale-lines-heading"><strong>Services vendus</strong><button type="button" data-service-add-line>+ Ajouter un service</button></div><div data-service-lines></div></section><p class="full sale-total" data-sale-total>0</p><div class="entity-modal-actions full"><button type="button" class="modal-cancel">Annuler</button><button class="modal-submit">${sale?'Enregistrer les modifications':'Enregistrer la facture'}</button></div></form></section>`;document.body.appendChild(modal);
  const form=modal.querySelector('form'),branchSelect=form.elements.namedItem('succursale_id'),clientSelect=form.elements.namedItem('client_id'),linesBox=modal.querySelector('[data-sale-lines]'),serviceLinesBox=modal.querySelector('[data-service-lines]'),serviceSection=modal.querySelector('[data-service-section]');modal.querySelector('.sale-total').insertAdjacentHTML('beforebegin',sale?'<p class="full">Une facture ne peut être modifiée qu’avant tout paiement.</p>':'<p class="full">La vente est enregistrée en attente. Son règlement sera saisi depuis le module Caisse.</p>');
  const counterClientField=form.querySelector('[data-counter-client-field]'),counterClientInput=counterClientField.querySelector('input');const syncCounterClientField=()=>{const counterSale=!clientSelect.value;counterClientField.hidden=!counterSale;counterClientInput.required=counterSale;if(!counterSale)counterClientInput.value='';};syncCounterClientField();clientSelect.addEventListener('change',syncCounterClientField);
  if(hasAccess('creer_ventes')||hasAccess('gerer_clients')){const addClientButton=document.createElement('button');addClientButton.type='button';addClientButton.className='sale-add-client-button';addClientButton.textContent='+ Ajouter un client';clientSelect.closest('label').append(addClientButton);addClientButton.addEventListener('click',()=>openSaleClientForm(branchSelect.value,client=>{if(!catalog)catalog={clients:[]};catalog.clients.push(client);const option=document.createElement('option');option.value=String(client.client_id);option.textContent=client.name;clientSelect.append(option);clientSelect.value=option.value;}));}
  const branches=branchOptions.length?branchOptions:sessionUser?.succursale_id?[{succursale_id:sessionUser.succursale_id,name:sessionUser.branch_name||'Ma succursale'}]:[];
  branchSelect.innerHTML=branches.map(b=>`<option value="${Number(b.succursale_id)}">${escapeHtml(b.name)}</option>`).join('');branchSelect.value=String(sale?.succursale_id||activeBranchId||sessionUser?.succursale_id||branches[0]?.succursale_id||'');hideFixedBranchChoice(branchSelect);
  form.elements.namedItem('invoice_no').value=sale?.invoice_no||`FAC-${new Date().toISOString().slice(0,10).replaceAll('-','')}-${Math.random().toString(36).slice(2,6).toUpperCase()}`;
  let catalog=null,catalogCategories=[];
  const loadCatalog=async()=>{
    linesBox.querySelectorAll('[data-sale-product]').forEach(select=>{select.disabled=true;select.innerHTML='<option value="">Chargement…</option>';});
    try {
      const selectedClient=clientSelect.value;
      catalog=await fetchReportData('sale-catalog',{succursale_id:branchSelect.value});
      catalogCategories=[...new Map(catalog.products.filter(product=>product.category_id&&product.category_name).map(product=>[String(product.category_id),{id:String(product.category_id),name:product.category_name}])).values()].sort((a,b)=>a.name.localeCompare(b.name,'fr'));
      clientSelect.innerHTML='<option value="">Client comptoir</option>'+catalog.clients.map(c=>`<option value="${Number(c.client_id)}">${escapeHtml(c.name)}</option>`).join('');
      clientSelect.value=selectedClient;
      syncCounterClientField();
      linesBox.querySelectorAll('[data-sale-line]').forEach(fillSaleProducts);
      linesBox.querySelectorAll('[data-sale-product]').forEach(select=>{select.disabled=false;if(select.options.length===1)select.options[0].textContent='Aucun produit disponible';});
      const branchSettings=serviceSettings?.branches?.find(item=>Number(item.succursale_id)===Number(branchSelect.value));
      serviceSection.hidden=!branchSettings?.service_sales_allowed&&!sale?.service_items?.length;
      if(serviceSection.hidden)serviceLinesBox.replaceChildren();
      else serviceLinesBox.querySelectorAll('[name=monais]').forEach(select=>{const old=select.value;const codes=[...new Set([...(catalog.currencies||[]),...catalog.products.map(p=>p.monais)])];select.innerHTML='<option value="">Monnaie</option>'+codes.map(code=>`<option value="${escapeHtml(code)}">${escapeHtml(code)}</option>`).join('');select.value=old;});
      refreshSaleTotal();
    } catch(error) {
      linesBox.querySelectorAll('[data-sale-product]').forEach(select=>{select.disabled=true;select.innerHTML=`<option value="">${escapeHtml(error.message||'Chargement impossible')}</option>`;});
      showToast(error.message);
    }
  };
  const refreshSaleAvailability=row=>{const select=row.querySelector('[data-sale-product]'),hint=row.querySelector('[data-sale-available-stock]'),option=select.selectedOptions[0];if(!option?.value){hint.textContent='Stock disponible : —';return;}const available=Number(option.dataset.quantity||0),requested=Number(row.querySelector('[data-sale-quantity]').value||0),unit=option.dataset.unit||'';hint.textContent=`Stock disponible dans cette succursale : ${available} ${unit}${requested>available?' · Quantité demandée supérieure au stock':''}`;};
  const fillSaleProducts=row=>{
    const select=row.querySelector('[data-sale-product]'),categorySelect=row.querySelector('[data-sale-category]');
    if(!catalog)return;
    const previous=select.value,category=categorySelect.value,query=row.querySelector('[data-sale-product-search]').value.trim().normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase();
    categorySelect.innerHTML='<option value="">Toutes les catégories</option>'+catalogCategories.map(item=>`<option value="${escapeHtml(item.id)}">${escapeHtml(item.name)}</option>`).join('');
    categorySelect.value=category;
    const matchingProducts=catalog.products.filter(product=>{
      const categoryMatches=!category||String(product.category_id)===category;
      const searchable=[product.name,product.sku,product.code_barre,product.category_name,product.unit_symbol,product.unit_name,product.monais].join(' ').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLocaleLowerCase();
      return categoryMatches&&(!query||searchable.includes(query));
    });
    const selectedProduct=catalog.products.find(product=>String(product.produit_id)===previous);
    if(selectedProduct&&!matchingProducts.some(product=>String(product.produit_id)===previous))matchingProducts.unshift(selectedProduct);
    const placeholder=matchingProducts.length?'Choisir un produit':query||category?'Aucun produit correspondant':'Aucun produit disponible';
    select.innerHTML=`<option value="">${placeholder}</option>`+matchingProducts.map(product=>`<option value="${Number(product.produit_id)}" data-price="${Number(product.unit_price)}" data-currency="${escapeHtml(product.monais)}" data-quantity="${Number(product.quantity)}" data-unit="${escapeHtml(product.unit_symbol||product.unit_name||'')}" data-perishable="${Number(product.est_perisable)}" data-fractional="${Number(product.quantite_fractionnaire)}">${escapeHtml(product.name)} · ${escapeHtml(product.sku)} · ${escapeHtml(product.category_name||'Sans catégorie')} · ${Number(product.quantity)} ${escapeHtml(product.unit_symbol||product.unit_name||'')} · ${escapeHtml(product.monais)}</option>`).join('');
    select.value=previous;
    refreshSaleAvailability(row);
  };
  const refreshSaleLinePrice=row=>{const option=row.querySelector('[data-sale-product]').selectedOptions[0],field=row.querySelector('[data-sale-price-field]'),input=row.querySelector('[data-sale-price]'),manual=Boolean(option?.value)&&(Boolean(sale)||Number(option.dataset.price||0)<=0);field.hidden=!manual;field.style.display=manual?'':'none';input.disabled=!manual;input.required=manual;if(!manual)input.value='';else if(sale&&!input.value)input.value=option.dataset.price||'';};
  const addLine=()=>{const row=document.createElement('div');row.dataset.saleLine='';row.className='sale-line';row.innerHTML='<div class="sale-product-field"><label>Rechercher un produit<input type="search" data-sale-product-search placeholder="Nom, référence ou catégorie" autocomplete="off"></label><label>Catégorie<select data-sale-category aria-label="Filtrer les produits par catégorie"><option value="">Toutes les catégories</option></select></label><label class="sale-product-choice">Produit<select data-sale-product required><option value="">Chargement…</option></select><small data-sale-available-stock role="status">Stock disponible : —</small></label></div><label>Quantité<input type="number" min="0.001" step="any" value="1" data-sale-quantity required></label><label data-sale-price-field hidden>Prix de vente<input type="number" min="0.01" step="0.01" data-sale-price disabled></label><label class="sale-discount-toggle"><input type="checkbox" data-sale-discount> Réduction</label><label data-sale-discount-field hidden>Réduction (montant)<input type="number" min="0" step="0.01" value="0" data-sale-discount-amount disabled></label><strong data-sale-line-total>—</strong><button type="button" data-sale-remove aria-label="Retirer le produit">×</button>';linesBox.appendChild(row);fillSaleProducts(row);refreshSaleLinePrice(row);refreshSaleTotal();};
  function refreshSaleTotal(){const totals=new Map();linesBox.querySelectorAll('[data-sale-line]').forEach(row=>{const option=row.querySelector('[data-sale-product]').selectedOptions[0],savedPrice=Number(option?.dataset.price||0),price=sale?Number(row.querySelector('[data-sale-price]').value||0):savedPrice>0?savedPrice:Number(row.querySelector('[data-sale-price]').value||0),qty=Number(row.querySelector('[data-sale-quantity]').value||0),gross=price*qty,reduced=row.querySelector('[data-sale-discount]').checked,discount=reduced?Math.min(gross,Number(row.querySelector('[data-sale-discount-amount]').value||0)):0,line=Math.max(0,gross-discount),currency=option?.dataset.currency||'';if(currency)totals.set(currency,(totals.get(currency)||0)+line);row.querySelector('[data-sale-line-total]').textContent=moneyCurrencyLabel(line,currency);});serviceLinesBox.querySelectorAll('[data-service-line]').forEach(row=>{const currency=row.querySelector('[name=monais]').value,amount=Math.max(0,Number(row.querySelector('[name=quantity]').value||0)*Number(row.querySelector('[name=unit_price]').value||0)-Number(row.querySelector('[name=discount_amount]').value||0));if(currency)totals.set(currency,(totals.get(currency)||0)+amount);});const summary=[...totals].map(([currency,total])=>moneyCurrencyLabel(total,currency)).join(' · ')||moneyCurrencyLabel(0,'');const itemCount=[...linesBox.querySelectorAll('[data-sale-line]')].reduce((count,row)=>count+Number(row.querySelector('[data-sale-quantity]').value||0),0)+[...serviceLinesBox.querySelectorAll('[data-service-line]')].reduce((count,row)=>count+Number(row.querySelector('[name=quantity]').value||0),0);modal.querySelector('[data-sale-total]').textContent=`Totaux par monnaie : ${summary} · ${itemCount} article(s)`;}
  const addServiceLine=(item=null)=>{const row=document.createElement('div');row.className='sale-line service-sale-line';row.dataset.serviceLine='';const codes=[...new Set([...(catalog?.currencies||[]),...(catalog?.products||[]).map(p=>p.monais),...(item?.monais?[item.monais]:[])])];row.innerHTML=`<label>Service<input name="service_name" maxlength="150" required></label><label>Quantité<input name="quantity" type="number" min="0.001" step="0.001" value="1" required></label><label>Prix unitaire<input name="unit_price" type="number" min="0.01" step="0.01" required></label><label>Remise<input name="discount_amount" type="number" min="0" step="0.01" value="0"></label><label>Monnaie<select name="monais" required><option value="">Monnaie</option>${codes.map(code=>`<option value="${escapeHtml(code)}">${escapeHtml(code)}</option>`).join('')}</select></label><button type="button" data-service-remove aria-label="Retirer le service">×</button>`;serviceLinesBox.append(row);if(item){row.querySelector('[name=service_name]').value=item.service_name??'';row.querySelector('[name=quantity]').value=item.quantity??1;row.querySelector('[name=unit_price]').value=item.unit_price??'';row.querySelector('[name=discount_amount]').value=item.discount_amount??0;row.querySelector('[name=monais]').value=item.monais??'';}};
  if(sale?.items?.length)sale.items.forEach(()=>addLine());else if(!sale)addLine();
  await loadCatalog();
  if(sale){
    form.elements.namedItem('invoice_no').value=sale.invoice_no;
    clientSelect.value=sale.client_id?String(sale.client_id):'';
    counterClientInput.value=sale.client_comptoir_name||'';
    syncCounterClientField();
    [...linesBox.querySelectorAll('[data-sale-line]')].forEach((row,index)=>{
      const item=sale.items[index],productSelect=row.querySelector('[data-sale-product]');
      productSelect.value=String(item.produit_id);
      row.querySelector('[data-sale-quantity]').value=item.quantity;
      const discounted=Number(item.discount_amount)>0;
      row.querySelector('[data-sale-discount]').checked=discounted;
      const discountInput=row.querySelector('[data-sale-discount-amount]');
      discountInput.disabled=!discounted;
      discountInput.closest('label').hidden=!discounted;
      discountInput.value=item.discount_amount;
      refreshSaleLinePrice(row);
      row.querySelector('[data-sale-price]').value=item.unit_price;
      refreshSaleAvailability(row);
    });
    sale.service_items.forEach(addServiceLine);
    refreshSaleTotal();
  }
  branchSelect.addEventListener('change',loadCatalog);
  modal.querySelector('[data-sale-add-line]').addEventListener('click',addLine);
  modal.querySelector('[data-service-add-line]').addEventListener('click',addServiceLine);
  serviceLinesBox.addEventListener('input',refreshSaleTotal);
  serviceLinesBox.addEventListener('change',refreshSaleTotal);
  serviceLinesBox.addEventListener('click',event=>{if(event.target.closest('[data-service-remove]')){event.target.closest('[data-service-line]').remove();refreshSaleTotal();}});
  linesBox.addEventListener('input',event=>{if(event.target.matches('[data-sale-product-search]'))fillSaleProducts(event.target.closest('[data-sale-line]'));if(event.target.matches('[data-sale-quantity]'))refreshSaleAvailability(event.target.closest('[data-sale-line]'));if(event.target.matches('[data-sale-quantity],[data-sale-price],[data-sale-discount-amount]'))refreshSaleTotal();});
  linesBox.addEventListener('change',event=>{const row=event.target.closest('[data-sale-line]');if(event.target.matches('[data-sale-category]'))fillSaleProducts(row);if(event.target.matches('[data-sale-discount]')){const field=row.querySelector('[data-sale-discount-field]'),input=row.querySelector('[data-sale-discount-amount]');field.hidden=!event.target.checked;input.disabled=!event.target.checked;if(!event.target.checked)input.value='0';}if(event.target.matches('[data-sale-product]')){const quantityInput=row.querySelector('[data-sale-quantity]'),fractional=event.target.selectedOptions[0]?.dataset.fractional==='1';quantityInput.min='0.001';quantityInput.step='any';if(!fractional&&!Number.isInteger(Number(quantityInput.value)))quantityInput.value='1';if(sale)row.querySelector('[data-sale-price]').value=event.target.selectedOptions[0]?.dataset.price||'';refreshSaleAvailability(row);refreshSaleLinePrice(row);}refreshSaleTotal();});
  linesBox.addEventListener('click',event=>{if(event.target.closest('[data-sale-remove]')){event.target.closest('[data-sale-line]').remove();refreshSaleTotal();}});
  modal.querySelector('.modal-cancel').addEventListener('click',()=>modal.remove());
  form.addEventListener('submit',async event=>{
    event.preventDefault();
    const rows=[...linesBox.querySelectorAll('[data-sale-line]')],serviceRows=[...serviceLinesBox.querySelectorAll('[data-service-line]')];
    if(!rows.length&&!serviceRows.length){showToast('Ajoutez au moins un produit ou un service.');return;}
    if(rows.some(row=>!row.querySelector('[data-sale-product]').value)){showToast('Choisissez un produit sur chaque ligne.');return;}
    if(rows.some(row=>{const option=row.querySelector('[data-sale-product]').selectedOptions[0],quantity=Number(row.querySelector('[data-sale-quantity]').value);return option.dataset.fractional!=='1'&&Number.isFinite(quantity)&&!Number.isInteger(quantity);})){showToast('Ce produit est suivi individuellement. Saisissez un nombre entier, sans virgule (ex. 1, 2 ou 3).');return;}
    if(rows.some(row=>{const quantity=Number(row.querySelector('[data-sale-quantity]').value);return !Number.isFinite(quantity)||quantity<=0;})){showToast('Saisissez une quantité supérieure à zéro.');return;}
    const items=rows.map(row=>({produit_id:Number(row.querySelector('[data-sale-product]').value),quantity:Number(row.querySelector('[data-sale-quantity]').value),unit_price:Number(row.querySelector('[data-sale-price]').value||0),discount_enabled:row.querySelector('[data-sale-discount]').checked?1:0,discount_amount:Number(row.querySelector('[data-sale-discount-amount]').value||0)}));
    if(rows.some(row=>{const option=row.querySelector('[data-sale-product]').selectedOptions[0];return Number(option?.dataset.price||0)<=0&&Number(row.querySelector('[data-sale-price]').value||0)<=0;})){showToast('Saisissez un prix de vente positif pour chaque produit concerné.');return;}
    const service_items=serviceRows.map(row=>({service_name:row.querySelector('[name=service_name]').value.trim(),quantity:Number(row.querySelector('[name=quantity]').value),unit_price:Number(row.querySelector('[name=unit_price]').value),discount_amount:Number(row.querySelector('[name=discount_amount]').value||0),monais:row.querySelector('[name=monais]').value}));
    if(service_items.some(item=>!item.service_name||item.quantity<=0||item.unit_price<=0||item.discount_amount<0||item.discount_amount>item.quantity*item.unit_price||!item.monais)){showToast('Completez chaque ligne de service et verifiez la remise.');return;}
    const body={vente_id:sale?.vente_id,invoice_no:form.elements.namedItem('invoice_no').value.trim(),succursale_id:Number(branchSelect.value),caisse_id:null,client_id:clientSelect.value||null,client_comptoir_name:clientSelect.value?'':counterClientInput.value.trim(),items,service_items};
    try {
      const response=await fetch(`../backend/public/auth.php?action=${sale?'update-sale':'create-sale'}`,{method:sale?'PATCH':'POST',headers:{'Content-Type':'application/json'},credentials:'include',body:JSON.stringify(body)});
      const result=await readJson(response);
      if(!response.ok||!result.success)throw new Error(result.message||(sale?'Modification de la facture impossible.':'Enregistrement de la vente impossible.'));
      modal.remove();
      showToast(sale?'Facture modifiée.':'Vente enregistrée. La facture est disponible dans la liste.');
      loadSalesRows();
      loadPendingSales();
      loadStock();
    } catch(error) { showToast(error.message); }
  });
}
async function openServiceSaleForm() {
  if (!hasAccess('creer_ventes')) return;
  let settings;
  try { settings = await loadServiceSalesSettings(); }
  catch (error) { showToast(error.message); return; }
  const branches = settings?.branches?.filter(branch => branch.service_sales_allowed) || [];
  if (!branches.length) {
    showToast('La vente de services n’est pas autorisée pour cette entreprise ou cette succursale.');
    return;
  }
  const modal = document.createElement('div');
  modal.className = 'entity-modal';
  modal.innerHTML = '<section class="entity-dialog sale-dialog service-sale-dialog"><header class="service-sale-hero"><div><span class="service-sale-eyebrow">FACTURATION DE PRESTATION</span><h2>Vendre un service</h2><p>Décrivez le service rendu et établissez sa facture.</p></div></header><div class="service-sale-steps"><span><b>1</b> Client</span><i></i><span><b>2</b> Prestation</span><i></i><span><b>3</b> Paiement en caisse</span></div><form class="entity-form service-sale-form"><label>Référence de facture<input name="invoice_no" required><small>Générée automatiquement, modifiable si besoin.</small></label><label>Succursale<select name="succursale_id" required></select></label><label class="full">Client (facultatif)<select name="client_id"><option value="">Client comptoir</option></select></label><label class="full" data-service-client>Nom du client<input name="client_comptoir_name" maxlength="100" required></label><div class="full sale-lines-wrap"><div class="sale-lines-heading"><strong>Prestations</strong><button type="button" data-service-add>+ Ajouter un service</button></div><div data-service-lines></div></div><p class="full service-sale-total-label">Montant de la facture</p><p class="full sale-total service-sale-total" data-service-total>Totaux par monnaie : —</p><div class="entity-modal-actions full"><button type="button" class="modal-cancel">Annuler</button><button class="modal-submit">Enregistrer la facture</button></div></form></section>';
  document.body.appendChild(modal);
  const form = modal.querySelector('form');
  const branch = form.elements.namedItem('succursale_id');
  const client = form.elements.namedItem('client_id');
  const clientName = form.elements.namedItem('client_comptoir_name');
  const lines = modal.querySelector('[data-service-lines]');
  branch.innerHTML = branches.map(item => `<option value="${Number(item.succursale_id)}">${escapeHtml(item.name)}</option>`).join('');
  const preferredBranch = branches.some(item => Number(item.succursale_id) === Number(activeBranchId))
    ? activeBranchId
    : branches.some(item => Number(item.succursale_id) === Number(sessionUser?.succursale_id))
      ? sessionUser.succursale_id
      : branches[0].succursale_id;
  branch.value = String(preferredBranch);
  hideFixedBranchChoice(branch);
  form.elements.namedItem('invoice_no').value = `FAC-${new Date().toISOString().slice(0, 10).replaceAll('-', '')}-S${Math.random().toString(36).slice(2, 5).toUpperCase()}`;

  const syncClient = () => {
    const counter = !client.value;
    modal.querySelector('[data-service-client]').hidden = !counter;
    clientName.required = counter;
    if (!counter) clientName.value = '';
  };
  client.addEventListener('change', syncClient);
  let codes = [];
  const recalc = () => {
    const totals = {};
    for (const row of lines.querySelectorAll('[data-service-line]')) {
      const quantity = Number(row.querySelector('[name=quantity]').value || 0);
      const price = Number(row.querySelector('[name=unit_price]').value || 0);
      const discount = Number(row.querySelector('[name=discount_amount]').value || 0);
      const currency = row.querySelector('[name=monais]').value;
      const subtotal = Math.max(0, quantity * price - discount);
      if (currency) totals[currency] = (totals[currency] || 0) + subtotal;
      row.querySelector('[data-service-subtotal]').textContent = moneyCurrencyLabel(subtotal, currency);
    }
    modal.querySelector('[data-service-total]').textContent = 'Totaux par monnaie : '
      + (Object.entries(totals).map(([currency, total]) => moneyCurrencyLabel(total, currency)).join(' · ') || '—');
  };
  const addLine = () => {
    const row = document.createElement('div');
    row.className = 'sale-line service-sale-line';
    row.dataset.serviceLine = '';
    row.innerHTML = `<label>Service rendu<input name="service_name" maxlength="150" required></label><label>Quantité rendue<input name="quantity" type="number" min="0.001" step="0.001" value="1" required></label><label>Prix unitaire<input name="unit_price" type="number" min="0.01" step="0.01" required></label><label>Remise<input name="discount_amount" type="number" min="0" step="0.01" value="0"></label><label>Monnaie<select name="monais" required><option value="">Choisir une monnaie</option>${codes.map(code => `<option value="${escapeHtml(code)}">${escapeHtml(code)}</option>`).join('')}</select></label><strong data-service-subtotal>—</strong><button type="button" data-service-remove aria-label="Retirer le service">×</button>`;
    lines.append(row);
    row.addEventListener('input', recalc);
    row.addEventListener('change', recalc);
    recalc();
  };
  const loadCatalog = async () => {
    try {
      const catalog = await fetchReportData('sale-catalog', {succursale_id:branch.value});
      client.innerHTML = '<option value="">Client comptoir</option>' + catalog.clients.map(item => `<option value="${Number(item.client_id)}">${escapeHtml(item.name)}</option>`).join('');
      syncClient();
      codes = [...new Set([...(catalog.currencies || []), ...catalog.cashboxes.map(item => item.monais), ...catalog.products.map(item => item.monais)])];
      if (!codes.length) throw new Error('Aucune monnaie active n’est configurée pour cette entreprise.');
      lines.querySelectorAll('[name=monais]').forEach(select => {
        const previous = select.value;
        select.innerHTML = '<option value="">Choisir une monnaie</option>' + codes.map(code => `<option value="${escapeHtml(code)}">${escapeHtml(code)}</option>`).join('');
        select.value = codes.includes(previous) ? previous : '';
      });
      recalc();
    } catch (error) {
      showToast(error.message);
      if (!lines.children.length) modal.remove();
    }
  };
  modal.querySelector('[data-service-add]').addEventListener('click', addLine);
  lines.addEventListener('click', event => {
    if (event.target.closest('[data-service-remove]')) {
      event.target.closest('[data-service-line]').remove();
      recalc();
    }
  });
  modal.querySelector('.modal-cancel').addEventListener('click', () => modal.remove());
  branch.addEventListener('change', loadCatalog);
  await loadCatalog();
  if (!modal.isConnected) return;
  addLine();

  form.addEventListener('submit', async event => {
    event.preventDefault();
    const items = [...lines.querySelectorAll('[data-service-line]')].map(row => ({
      service_name:row.querySelector('[name=service_name]').value.trim(),
      quantity:Number(row.querySelector('[name=quantity]').value),
      unit_price:Number(row.querySelector('[name=unit_price]').value),
      discount_amount:Number(row.querySelector('[name=discount_amount]').value || 0),
      monais:row.querySelector('[name=monais]').value,
    }));
    if (!items.length || items.some(item => !item.service_name || item.quantity <= 0 || item.unit_price <= 0
      || item.discount_amount < 0 || item.discount_amount > item.quantity * item.unit_price || !item.monais)) {
      showToast('Complétez les informations de chaque prestation.');
      return;
    }
    const body = {
      invoice_no:form.elements.namedItem('invoice_no').value.trim(),
      succursale_id:Number(branch.value),
      client_id:client.value || null,
      client_comptoir_name:client.value ? '' : clientName.value.trim(),
      items,
    };
    try {
      const response = await fetch('../backend/public/auth.php?action=create-service-sale', {
        method:'POST',
        headers:{'Content-Type':'application/json'},
        credentials:'include',
        body:JSON.stringify(body),
      });
      const result = await readJson(response);
      if (!response.ok || !result.success) throw new Error(result.message || 'Création de la facture impossible.');
      modal.remove();
      showToast('Facture de service créée. Le paiement se fait depuis la caisse.');
      loadSalesRows();
      loadPendingSales();
    } catch (error) {
      showToast(error.message);
    }
  });
}
function labelSaleInvoiceButtons(root) {
  root.querySelectorAll('[data-sale-receipt]').forEach(button => {
    button.dataset.saleInvoice = button.dataset.saleReceipt;
    delete button.dataset.saleReceipt;
    button.className = 'document-action-button';
    button.textContent = 'Facture';
    button.title = 'Imprimer la facture';
    button.setAttribute('aria-label', 'Imprimer la facture');
  });
  if (root.id !== 'sales-rows') return;
  root.querySelectorAll('[data-sale-invoice]').forEach(button => {
    const saleId = Number(button.dataset.saleInvoice);
    let checkbox = button.parentElement.querySelector(`[data-sale-print-select="${saleId}"]`);
    if (!checkbox) {
      checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.dataset.salePrintSelect = String(saleId);
      checkbox.setAttribute('aria-label', `Sélectionner la facture ${button.closest('tr')?.cells[0]?.textContent.trim() || saleId}`);
      button.before(checkbox, document.createTextNode(' '));
    }
    checkbox.checked = selectedSaleInvoices.has(saleId);
  });
  syncSelectedSaleInvoicesButton();
}
function syncSelectedSaleInvoicesButton() {
  const button = document.querySelector('[data-print-selected-sales]');
  if (!button) return;
  const selectedCount = selectedSaleInvoices.size;
  button.hidden = selectedCount === 0;
  button.textContent = `Imprimer les factures sélectionnées (${selectedCount})`;
}
async function loadSalesRows(page = 1) {
  const body = document.getElementById('sales-rows'); if (!body) return;
  try {
    const headers = body.closest('table')?.tHead?.rows[0]?.cells;
    if (headers) {
      headers[3].textContent = 'Vendeur';
      headers[5].textContent = 'Produits';
      headers[2].hidden = !isCompanyWideReport();
    }
    const result = await fetchReportPage('sales-list', page);
    const sales = result.rows;
    document.getElementById('sales-count').textContent = `${result.pagination.total} vente${result.pagination.total === 1 ? '' : 's'} enregistrée${result.pagination.total === 1 ? '' : 's'}`;
    body.innerHTML = sales.length ? sales.map(sale => {const unpaidPending=sale.status==='PENDING'&&Number(sale.amount_paid)<=0;const cancelable=sale.status!=='CANCELLED'&&(unpaidPending||Date.now()-new Date(sale.sale_date).getTime()<172800000);return `<tr data-report-date="${escapeHtml(String(sale.sale_date).slice(0, 10))}"><td>${escapeHtml(sale.invoice_no)}</td><td>${escapeHtml(sale.client_name||'Client comptoir')}</td><td${isCompanyWideReport()?'':' hidden'}>${escapeHtml(sale.branch_name||'—')}</td><td>${escapeHtml(sale.seller_name||sale.cashier||'—')}</td><td>${escapeHtml(dateLabel(sale.sale_date))}</td><td>${escapeHtml(sale.product_names||'—')}</td><td>${escapeHtml(saleCurrencyAmounts(sale,'total_amount'))}</td><td>${escapeHtml(saleCurrencyAmounts(sale,'amount_paid'))}</td><td>${statusBadgeMarkup(sale.status, saleStatusLabel(sale.status))}</td><td>${unpaidPending&&hasAccess('modifier_ventes')?`<button type="button" title="Modifier la facture avant paiement" aria-label="Modifier la facture avant paiement" data-sale-edit="${Number(sale.vente_id)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"/></svg></button> `:''}<button type="button" title="Imprimer la pièce justificative" aria-label="Imprimer la pièce justificative" data-sale-receipt="${Number(sale.vente_id)}">Imprimer la pièce justificative</button>${cancelable&&hasAccess('modifier_ventes')?` <button type="button" data-sale-cancel="${Number(sale.vente_id)}">Annuler</button>`:''}</td></tr>`;}).join('') : '<tr><td colspan="10">Aucune vente enregistrée.</td></tr>';
    sales.forEach((sale, index) => {
      if (body.rows[index]) body.rows[index].dataset.statusTone = statusTone(sale.status);
    });
    labelSaleInvoiceButtons(body);
    filterCurrentReport();
    showPagination(body, 'sales', result.pagination, loadSalesRows);
  } catch (error) { showLoadError('sales-rows', error, 10); }
}
function ensureBankPanels(){
  if(document.getElementById('bank-admin-panel'))return;
  const externalPanel=document.getElementById('external-payment-rows')?.closest('.panel');
  if(!externalPanel)return;
  externalPanel.insertAdjacentHTML('afterend',`<section class="panel" id="bank-admin-panel"><div class="panel-header"><div><h2>Banques de l’entreprise</h2><p class="panel-subtitle">Créez et gérez les banques associées aux opérations bancaires.</p></div><button type="button" class="text-button" data-bank-form-open>+ Ajouter une banque</button></div><form id="bank-create-form" class="entity-form" style="margin-bottom:16px" hidden><input type="hidden" name="banque_id"><label>Nom de la banque<input name="name" maxlength="120" required placeholder="Ex. Banque Atlantique"></label><label>Numéro de compte (facultatif)<input name="account_number" maxlength="80"></label><div class="entity-modal-actions"><button type="button" class="modal-cancel" data-bank-form-close>Fermer</button><button class="modal-submit">Ajouter la banque</button></div></form><div style="overflow:auto"><table class="data-table"><thead><tr><th>Banque</th><th>Compte</th><th>Actions</th></tr></thead><tbody id="bank-rows"><tr><td colspan="3">Chargement…</td></tr></tbody></table></div></section><section class="panel" id="bank-operations-panel"><div class="panel-header"><div><h2>Opérations par banque</h2><p class="panel-subtitle">Consultez les mouvements rattachés à une banque.</p></div><select id="bank-operation-select" class="select-field"><option value="">Choisir une banque</option></select></div><div style="overflow:auto"><table class="data-table"><thead><tr><th>Date</th><th>Banque</th><th>Caisse</th><th>Succursale</th><th>Opération</th><th>Motif</th><th>Montant</th></tr></thead><tbody id="bank-operation-rows"><tr><td colspan="7">Choisissez une banque.</td></tr></tbody></table></div></section>`);
  const form=document.getElementById('bank-create-form'),openButton=document.querySelector('[data-bank-form-open]');
  const resetForm=()=>{form.reset();form.hidden=true;form.querySelector('.modal-submit').textContent='Ajouter la banque';delete form.dataset.editing;};
  if(!hasAccess('modifier_caisse')){form.hidden=true;openButton.hidden=true;}
  openButton.addEventListener('click',()=>{resetForm();form.hidden=false;form.elements.namedItem('name').focus();});
  form.querySelector('[data-bank-form-close]').addEventListener('click',resetForm);
  form.addEventListener('submit',async event=>{
    event.preventDefault();
    const editing=Boolean(form.dataset.editing);
    try{
      const response=await fetch('../backend/public/auth.php?action=banks',{method:editing?'PUT':'POST',headers:{'Content-Type':'application/json'},credentials:'include',body:JSON.stringify(Object.fromEntries(new FormData(form)))});
      const result=await readJson(response);
      if(!response.ok||!result.success)throw new Error(result.message||(editing?'Modification':'Création')+' de la banque impossible.');
      resetForm();
      showToast(editing?'Banque modifiée.':'Banque enregistrée.');
      await loadBanks();
    }catch(error){showToast(error.message);}
  });
  document.getElementById('bank-rows').addEventListener('click',async event=>{
    const edit=event.target.closest('[data-bank-edit]');
    if(edit){
      form.hidden=false;
      form.dataset.editing=edit.dataset.bankEdit;
      form.elements.namedItem('banque_id').value=edit.dataset.bankEdit;
      form.elements.namedItem('name').value=edit.dataset.bankName;
      form.elements.namedItem('account_number').value=edit.dataset.bankAccount||'';
      form.querySelector('.modal-submit').textContent='Enregistrer les modifications';
      form.elements.namedItem('name').focus();
      return;
    }
    const remove=event.target.closest('[data-bank-delete]');
    if(!remove||!window.confirm(`Supprimer la banque « ${remove.dataset.bankName} » de la liste active ?`))return;
    try{
      const response=await fetch(`../backend/public/auth.php?action=banks&banque_id=${encodeURIComponent(remove.dataset.bankDelete)}`,{method:'DELETE',credentials:'include'});
      const result=await readJson(response);
      if(!response.ok||!result.success)throw new Error(result.message||'Suppression de la banque impossible.');
      showToast('Banque supprimée de la liste active.');
      await loadBanks();
    }catch(error){showToast(error.message);}
  });
  document.getElementById('bank-operation-select').addEventListener('change',event=>loadBankOperations(event.currentTarget.value));
}
async function loadBanks(){
  const list=document.getElementById('bank-rows'),select=document.getElementById('bank-operation-select');
  if(!list||!select)return;
  try{
    const response=await fetch('../backend/public/auth.php?action=banks',{credentials:'include',cache:'no-store'}),result=await readJson(response);
    if(!response.ok||!result.success)throw new Error(result.message||'Chargement des banques impossible.');
    const selected=select.value,banks=result.data||[],canEdit=hasAccess('modifier_caisse');
    list.innerHTML=banks.length?banks.map(bank=>`<tr><td>${escapeHtml(bank.name)}</td><td>${escapeHtml(bank.account_number||'—')}</td><td>${canEdit?`<button type="button" data-bank-edit="${Number(bank.banque_id)}" data-bank-name="${escapeHtml(bank.name)}" data-bank-account="${escapeHtml(bank.account_number||'')}">Modifier</button> <button type="button" data-bank-delete="${Number(bank.banque_id)}" data-bank-name="${escapeHtml(bank.name)}">Supprimer</button>`:'—'}</td></tr>`).join(''):'<tr><td colspan="3">Aucune banque enregistrée.</td></tr>';
    select.innerHTML='<option value="">Choisir une banque</option>'+banks.map(bank=>`<option value="${Number(bank.banque_id)}">${escapeHtml(bank.name)}${bank.account_number?` · ${escapeHtml(bank.account_number)}`:''}</option>`).join('');
    if(banks.some(bank=>String(bank.banque_id)===selected))select.value=selected;else if(banks.length)select.value=String(banks[0].banque_id);
    if(select.value)await loadBankOperations(select.value);
  }catch(error){list.innerHTML=`<tr><td colspan="3">${escapeHtml(error.message)}</td></tr>`;}
}
async function loadBankOperations(bankId){
  const body=document.getElementById('bank-operation-rows');if(!body)return;if(!bankId){body.innerHTML='<tr><td colspan="7">Choisissez une banque.</td></tr>';return;}
  try{const result=await fetchReportData('bank-operations',{banque_id:bankId}),summary=result.summary||[],rows=result.operations||[],panel=body.closest('.panel');let summaryBox=panel.querySelector('#bank-balance-summary');if(!summaryBox){summaryBox=document.createElement('div');summaryBox.id='bank-balance-summary';summaryBox.style.overflow='auto';panel.querySelector('.panel-header').after(summaryBox);}summaryBox.innerHTML=summary.length?`<table class="data-table"><thead><tr><th>Monnaie</th><th>Total entrées</th><th>Total sorties</th><th>Solde net</th><th>Opérations</th></tr></thead><tbody>${summary.map(row=>`<tr><td>${escapeHtml(row.monais)}</td><td>${moneyCurrencyLabel(row.entrees,row.monais)}</td><td>${moneyCurrencyLabel(row.sorties,row.monais)}</td><td><strong>${moneyCurrencyLabel(row.solde,row.monais)}</strong></td><td>${Number(row.operations)}</td></tr>`).join('')}</tbody></table>`:'<p class="panel-subtitle">Aucun mouvement comptabilisé pour cette banque.</p>';body.innerHTML=rows.length?rows.map(row=>`<tr data-report-date="${escapeHtml(String(row.movement_date).slice(0,10))}"><td>${escapeHtml(dateLabel(row.movement_date))}</td><td>${escapeHtml(row.bank_name)}</td><td>${escapeHtml(row.cash_name)}</td><td>${escapeHtml(row.branch_name)}</td><td>${escapeHtml(row.type==='ENTREE'?'Entrée':'Sortie')} · ${escapeHtml(row.payment_mode||'Banque')}</td><td>${escapeHtml(row.reason||'—')}${row.bank_reference?`<br><small>Réf. bancaire : ${escapeHtml(row.bank_reference)}</small>`:''}</td><td>${moneyCurrencyLabel(row.amount,row.monais)}</td></tr>`).join(''):'<tr><td colspan="7">Aucune opération enregistrée pour cette banque.</td></tr>';
  }catch(error){body.innerHTML=`<tr><td colspan="7">${escapeHtml(error.message)}</td></tr>`;}
}
function addSalePaymentReceiptActions(body, rows) {
  const header = body?.closest('table')?.tHead?.rows[0];
  if (!body || !header) return;
  if (!header.querySelector('[data-sale-payment-action]')) {
    const actionHeader = document.createElement('th');
    actionHeader.dataset.salePaymentAction = 'true';
    actionHeader.textContent = 'Actions';
    header.append(actionHeader);
  }
  if (body.rows.length === 1 && body.rows[0].querySelector('td[colspan]')) {
    body.rows[0].cells[0].colSpan = header.cells.length;
    return;
  }
  rows.forEach((row, index) => {
    const tableRow = body.rows[index];
    if (!tableRow) return;
    const actionCell = tableRow.insertCell();
    if (body.id === 'cash-movement-rows') {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'document-action-button';
      button.dataset.cashMovementReceipt = String(Number(row.mouvement_id));
      button.textContent = row.type === 'SORTIE' ? 'Bon de sortie' : 'Reçu';
      button.title = row.type === 'SORTIE' ? 'Imprimer le bon de sortie de caisse' : 'Imprimer le reçu de cette entrée';
      button.setAttribute('aria-label', button.title);
      actionCell.append(button);
      return;
    }
    if (Number(row.vente_id || 0) < 1 || (row.operation && row.operation !== 'Vente')) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'document-action-button';
    button.dataset.salePaymentReceipt = String(Number(row.vente_id));
    button.dataset.salePaymentId = String(Number(row.paiement_id || 0));
    button.dataset.salePaymentAmount = String(Number(row.amount));
    button.dataset.salePaymentCurrency = String(row.monais || '');
    button.dataset.salePaymentDate = String(row.payment_date || row.movement_date || '');
    button.dataset.salePaymentMode = String(row.payment_mode || 'Caisse');
    button.dataset.salePaymentReference = String(row.reference || row.bank_reference || '');
    button.dataset.salePaymentInvoice = String(row.document_no || row.invoice_no || '');
    button.dataset.salePaymentNumber = String(row.mouvement_id || row.paiement_id || '');
    button.textContent = 'Reçu';
    button.title = 'Imprimer le reçu de ce paiement';
    button.setAttribute('aria-label', 'Imprimer le reçu de ce paiement');
    actionCell.append(button);
  });
  body.querySelectorAll('tr[data-report-total]').forEach(row => row.insertCell());
  if (body.id === 'cash-movement-rows') syncSelectedCashPrintButton();
}
function updateExchangeRateLabel(panel) {
  const reference = panel.querySelector('#exchange-reference-form [name="monais"]').value || '…';
  const currency = panel.querySelector('#exchange-rate-form [name="monais"]').value || '…';
  panel.querySelector('[data-exchange-rate-label]').textContent = `Valeur de 1 ${currency} en ${reference}`;
}
function ensureExchangeRatePanel() {
  if (document.getElementById('exchange-rates-panel')) return;
  const cashPanel = document.getElementById('cash-rows')?.closest('.panel');
  if (!cashPanel) return;
  const panel = document.createElement('section');
  panel.id = 'exchange-rates-panel';
  panel.className = 'panel';
  panel.innerHTML = `<div class="panel-header"><div><h2>Taux de change</h2><p class="panel-subtitle">Choisissez la monnaie dans laquelle votre entreprise exprime ses prix. Elle sert de base au calcul des conversions.</p></div></div><form id="exchange-reference-form" class="filter-bar"><label>Monnaie de référence<select name="monais" required></select></label><button type="submit" class="primary-button">Enregistrer la référence</button><button type="button" class="icon-action-button icon-action-danger" data-exchange-reference-delete title="Supprimer la monnaie de référence" aria-label="Supprimer la monnaie de référence" hidden><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16m-14 0 1 14h10l1-14M9 7V4h6v3m-5 4v6m4-6v6"/></svg></button></form><p class="exchange-rate-help" data-exchange-reference-help></p><form id="exchange-rate-form" class="filter-bar"><label>Monnaie à convertir<select name="monais" required></select></label><label><span data-exchange-rate-label>Valeur de 1 unité en monnaie de référence</span><input name="taux_vers_reference" type="number" min="0.0000000001" step="any" required></label><button type="submit" class="primary-button">Créer le taux</button><button type="button" class="text-button" data-exchange-cancel hidden>Annuler</button></form><p class="panel-subtitle" data-exchange-hint></p><div style="overflow:auto"><table class="data-table"><thead><tr><th>Monnaie</th><th>Taux vers la référence</th><th>Mis à jour le</th><th>Actions</th></tr></thead><tbody data-exchange-rates><tr><td colspan="4">Chargement…</td></tr></tbody></table></div>`;
  cashPanel.insertAdjacentElement('afterend', panel);
  const referenceForm = panel.querySelector('#exchange-reference-form');
  const rateForm = panel.querySelector('#exchange-rate-form');
  const cancelButton = panel.querySelector('[data-exchange-cancel]');
  const deleteReferenceButton = panel.querySelector('[data-exchange-reference-delete]');
  referenceForm.elements.namedItem('monais').addEventListener('change', () => updateExchangeRateLabel(panel));
  rateForm.elements.namedItem('monais').addEventListener('change', () => updateExchangeRateLabel(panel));
  const resetRateForm = () => {
    rateForm.reset();
    rateForm.elements.namedItem('monais').disabled = false;
    rateForm.querySelector('[type="submit"]').textContent = 'Créer le taux';
    cancelButton.hidden = true;
    delete rateForm.dataset.editing;
  };
  cancelButton.addEventListener('click', resetRateForm);
  referenceForm.addEventListener('submit', async event => {
    event.preventDefault();
    try {
      const response = await fetch('../backend/public/auth.php?action=exchange-rates', {method:'POST',headers:{'Content-Type':'application/json'},credentials:'include',body:JSON.stringify({type:'reference',monais:referenceForm.elements.namedItem('monais').value})});
      const result = await readJson(response);
      if (!response.ok || !result.success) throw new Error(result.message || 'Enregistrement de la monnaie de référence impossible.');
      showToast('Monnaie de référence enregistrée.');
      await loadExchangeRates();
    } catch (error) { showToast(error.message); }
  });
  deleteReferenceButton.addEventListener('click', async () => {
    if (!window.confirm('Supprimer la monnaie de référence ? Cette action est possible uniquement après la suppression de tous les taux de change.')) return;
    try {
      const response = await fetch('../backend/public/auth.php?action=exchange-rates&type=reference', {method:'DELETE',credentials:'include'});
      const result = await readJson(response);
      if (!response.ok || !result.success) throw new Error(result.message || 'Suppression de la monnaie de référence impossible.');
      showToast('Monnaie de référence supprimée.');
      await loadExchangeRates();
    } catch (error) { showToast(error.message); }
  });
  rateForm.addEventListener('submit', async event => {
    event.preventDefault();
    const formData = new FormData(rateForm);
    const currency = String(formData.get('monais') || '');
    const method = rateForm.dataset.editing ? 'PUT' : 'POST';
    try {
      const response = await fetch('../backend/public/auth.php?action=exchange-rates', {method,headers:{'Content-Type':'application/json'},credentials:'include',body:JSON.stringify({type:'rate',monais:currency,taux_vers_reference:Number(formData.get('taux_vers_reference'))})});
      const result = await readJson(response);
      if (!response.ok || !result.success) throw new Error(result.message || 'Enregistrement du taux impossible.');
      resetRateForm();
      showToast(method === 'PUT' ? 'Taux de change modifié.' : 'Taux de change créé.');
      await loadExchangeRates();
    } catch (error) { showToast(error.message); }
  });
  panel.querySelector('[data-exchange-rates]').addEventListener('click', async event => {
    const editButton = event.target.closest('[data-exchange-edit]');
    if (editButton) {
      rateForm.elements.namedItem('monais').value = editButton.dataset.exchangeEdit;
      rateForm.elements.namedItem('monais').disabled = true;
      rateForm.elements.namedItem('taux_vers_reference').value = editButton.dataset.rate;
      rateForm.dataset.editing = editButton.dataset.exchangeEdit;
      rateForm.querySelector('[type="submit"]').textContent = 'Modifier le taux';
      cancelButton.hidden = false;
      updateExchangeRateLabel(panel);
      return;
    }
    const deleteButton = event.target.closest('[data-exchange-delete]');
    if (!deleteButton || !window.confirm(`Supprimer le taux de ${deleteButton.dataset.exchangeDelete} ?`)) return;
    try {
      const response = await fetch(`../backend/public/auth.php?action=exchange-rates&monais=${encodeURIComponent(deleteButton.dataset.exchangeDelete)}`, {method:'DELETE',credentials:'include'});
      const result = await readJson(response);
      if (!response.ok || !result.success) throw new Error(result.message || 'Suppression du taux impossible.');
      showToast('Taux de change supprimé.');
      await loadExchangeRates();
    } catch (error) { showToast(error.message); }
  });
}
async function loadExchangeRates() {
  const panel = document.getElementById('exchange-rates-panel');
  if (!panel) return;
  try {
    const response = await fetch('../backend/public/auth.php?action=exchange-rates', {credentials:'include',cache:'no-store'});
    const result = await readJson(response);
    if (!response.ok || !result.success) throw new Error(result.message || 'Chargement des taux impossible.');
    const data = result.data;
    const referenceForm = panel.querySelector('#exchange-reference-form');
    const rateForm = panel.querySelector('#exchange-rate-form');
    const referenceSelect = referenceForm.elements.namedItem('monais');
    const currencySelect = rateForm.elements.namedItem('monais');
    const currencies = data.currencies || [];
    referenceSelect.innerHTML = currencies.map(item => `<option value="${escapeHtml(item.type_monais)}"${item.type_monais === data.reference_currency ? ' selected' : ''}>${escapeHtml(item.type_monais)}${item.description ? ` · ${escapeHtml(item.description)}` : ''}</option>`).join('');
    const selectedCurrency = currencySelect.value;
    currencySelect.innerHTML = currencies.filter(item => item.type_monais !== data.reference_currency).map(item => `<option value="${escapeHtml(item.type_monais)}">${escapeHtml(item.type_monais)}${item.description ? ` · ${escapeHtml(item.description)}` : ''}</option>`).join('');
    if ([...currencySelect.options].some(option => option.value === selectedCurrency)) currencySelect.value = selectedCurrency;
    updateExchangeRateLabel(panel);
    const editable = hasAccess('voir_caisse');
    referenceForm.hidden = !editable;
    rateForm.hidden = !editable;
    referenceSelect.disabled = !editable || currencies.length === 0;
    const deleteReferenceButton = panel.querySelector('[data-exchange-reference-delete]');
    deleteReferenceButton.hidden = !editable || !data.reference_currency;
    deleteReferenceButton.disabled = !editable || !data.reference_currency;
    rateForm.querySelector('[type="submit"]').disabled = !editable || !data.reference_currency || currencySelect.options.length === 0;
    panel.querySelector('[data-exchange-reference-help]').textContent = data.reference_currency
      ? `La référence est ${data.reference_currency}. Exemple : un taux USD de 2 300 signifie 1 USD = 2 300 ${data.reference_currency}, donc 2 300 ${data.reference_currency} = 1 USD. Pour convertir des ${data.reference_currency} en USD, divisez le montant par 2 300. Les paiements sont convertis automatiquement dans les deux sens vers la monnaie de la facture. Pour changer la référence après avoir créé des taux, supprimez d’abord ces taux.`
      : 'Étape 1 : sélectionnez la monnaie habituelle de votre entreprise ci-dessus et enregistrez-la. Ensuite, ajoutez un taux pour chaque autre monnaie.';
    panel.querySelector('[data-exchange-hint]').textContent = data.reference_currency
      ? `Étape 2 : choisissez une autre monnaie et indiquez combien vaut 1 unité de cette monnaie en ${data.reference_currency}. Le taux inverse est calculé automatiquement.`
      : '';
    const rates = data.rates || [];
    panel.querySelector('[data-exchange-rates]').innerHTML = rates.length ? rates.map(rate => {
      const isReference = rate.monais === data.reference_currency;
      const rateValue = Number(rate.taux_vers_reference);
      const rateLabel = rateValue.toLocaleString('fr-FR',{maximumFractionDigits:10});
      const inverseLabel = rateValue > 0 ? `${rateValue.toLocaleString('fr-FR',{maximumFractionDigits:10})} ${escapeHtml(data.reference_currency || '')} = 1 ${escapeHtml(rate.monais)}` : '';
      return `<tr><td>${escapeHtml(rate.monais)}${isReference ? ' (référence)' : ''}</td><td>${isReference ? '1' : `1 ${escapeHtml(rate.monais)} = ${rateLabel} ${escapeHtml(data.reference_currency || '')}${inverseLabel ? `<br><small>${inverseLabel}</small>` : ''}`}</td><td>${escapeHtml(rate.updated_at || '—')}</td><td>${!editable || isReference ? '—' : `<button type="button" class="icon-action-button" data-exchange-edit="${escapeHtml(rate.monais)}" data-rate="${rateValue}" title="Modifier le taux ${escapeHtml(rate.monais)}" aria-label="Modifier le taux ${escapeHtml(rate.monais)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L8 18l-4 1 1-4Z"/></svg></button> <button type="button" class="icon-action-button icon-action-danger" data-exchange-delete="${escapeHtml(rate.monais)}" title="Supprimer le taux ${escapeHtml(rate.monais)}" aria-label="Supprimer le taux ${escapeHtml(rate.monais)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16m-14 0 1 14h10l1-14M9 7V4h6v3m-5 4v6m4-6v6"/></svg></button>`}</td></tr>`;
    }).join('') : '<tr><td colspan="4">Aucun taux enregistré.</td></tr>';
  } catch (error) {
    panel.querySelector('[data-exchange-rates]').innerHTML = `<tr><td colspan="4">${escapeHtml(error.message)}</td></tr>`;
  }
}
async function loadCashRows(page = 1, movementPage = 1, externalPage = 1, debtPage = 1) {
  const body = document.getElementById('cash-rows'); if (!body) return;
  const manualActions = container.querySelector('.cash-manual-actions');
  const activeCashBranchId = activeBranchId || (!canSelectCompanyBranches() ? sessionUser?.succursale_id : null);
  const activeCashBranchAllowsQr = activeCashBranchId
    ? qrCodesAllowedAtBranch(activeCashBranchId)
    : branchOptions.some(branch => qrCodesAllowedAtBranch(branch.succursale_id));
  const canScanInvoice = hasAccess('modifier_caisse') && activeCashBranchAllowsQr;
  if (!canScanInvoice) manualActions?.querySelector('[data-cash-scan-invoice]')?.remove();
  if (manualActions && canScanInvoice && !manualActions.querySelector('[data-cash-scan-invoice]')) {
    manualActions.insertAdjacentHTML('beforeend', '<button type="button" class="cash-action-button cash-action-in" data-cash-scan-invoice aria-label="Scanner une facture pour enregistrer son paiement"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8V5a1 1 0 0 1 1-1h3m8 0h3a1 1 0 0 1 1 1v3M4 16v3a1 1 0 0 0 1 1h3m8 0h3a1 1 0 0 0 1-1v-3"/><path d="M8 12h8m-7-3v6m6-6v6"/></svg><span>Scanner une facture</span></button>');
    manualActions.querySelector('[data-cash-scan-invoice]').addEventListener('click', () => openCameraCodeScanner({
      title: 'Scanner une facture',
      placeholder: 'Code QR de facture ou identifiant de vente',
      onCode: async value => {
        const saleId = scannedInvoiceId(value);
        if (!saleId) { showToast('Ce code ne contient pas une facture reconnue.'); return; }
        await openSalePaymentById(saleId);
      },
    }));
  }
  try {
    const {from,to,search}=reportFilterValues();
    const searchParams = {...(search ? {recherche:search} : {}),...(from ? {date_debut:from} : {}),...(to ? {date_fin:to} : {})};
    const [result,movementResult,paymentResult,debtResult] = await Promise.all([fetchReportPage('cashboxes-list', page, searchParams),fetchReportPage('cash-movements',movementPage,searchParams),fetchReportPage('payment-journal',externalPage,searchParams),fetchReportPage('cash-debts',debtPage,searchParams)]);
    const externalPayments = paymentResult.rows;
    const cashboxes = result.rows;
    body.innerHTML = cashboxes.length ? cashboxes.map(item => `<tr data-report-date="${escapeHtml(String(item.date_ouverture||'').slice(0,10))}" data-search-text="${escapeHtml([item.name,branchOptions.find(branch => Number(branch.succursale_id) === Number(item.succursale_id))?.name||'',item.currency_name,item.monais,item.payment_mode,item.bank_name||'',item.statut].join(' '))}"><td>${escapeHtml(item.name)}</td><td>${escapeHtml(branchOptions.find(branch => Number(branch.succursale_id) === Number(item.succursale_id))?.name || `ID ${Number(item.succursale_id)}`)}</td><td>${escapeHtml(item.currency_name)} (${escapeHtml(item.monais)}) · ${escapeHtml(item.payment_mode)}${item.bank_name?` · ${escapeHtml(item.bank_name)}`:``}</td><td>${escapeHtml(dateLabel(item.date_ouverture))}</td><td>${moneyCurrencyLabel(item.solde_ouverture,item.monais)}</td><td>${moneyCurrencyLabel(item.solde_courant,item.monais)}</td><td>${item.statut === 'FERMEE' ? moneyCurrencyLabel(item.solde_fermeture,item.monais) : '—'}</td><td>${statusBadgeMarkup(item.statut)}</td><td>${item.statut === 'OUVERTE' && hasAccess('modifier_caisse') ? `<button type="button" data-cash-close="${Number(item.caisse_id)}">Clôturer</button>` : item.statut === 'FERMEE' && hasAccess('creer_caisse') ? `<button type="button" data-cash-reopen="${Number(item.caisse_id)}" data-cash-name="${escapeHtml(item.name)}" data-cash-branch="${Number(item.succursale_id)}" data-cash-currency="${escapeHtml(item.monais)}" data-cash-mode="${Number(item.mode_paiement_id)}">Ouvrir</button>` : '—'}</td></tr>`).join('') : '<tr><td colspan="9">Aucune caisse enregistrée.</td></tr>';
    cashboxes.forEach((item,index)=>{
      const row=body.rows[index];
      if(!row)return;
      row.dataset.statusTone=statusTone(item.statut);
      const reopen=row.querySelector('[data-cash-reopen]');
      if(reopen)reopen.dataset.cashBank=String(item.banque_id||'');
      if(item.statut==='FERMEE'&&hasAccess('supprimer_caisse'))row.cells[row.cells.length-1].insertAdjacentHTML('beforeend',` <button type="button" class="icon-action-button" title="Supprimer la caisse" aria-label="Supprimer la caisse" data-cash-delete="${Number(item.caisse_id)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16m-14 0 1 14h10l1-14M9 7V4h6v3m-5 4v6m4-6v6"/></svg></button>`);
    });
    showPagination(body, 'cash', result.pagination, next=>loadCashRows(next,movementPage,externalPage,debtPage));
    const movementBody=document.getElementById('cash-movement-rows');if(movementBody){    movementBody.innerHTML=movementResult.rows.length?movementResult.rows.map(row=>`<tr data-report-date="${escapeHtml(String(row.movement_date).slice(0,10))}" data-search-text="${escapeHtml([row.cashier||'',row.branch_name||'',row.invoice_no||'',row.client_name||'',row.dette_beneficiaire||'',row.dette_telephone||'',row.dette_description||'',row.bank_reference||'',row.monais||''].join(' '))}"><td><input type="checkbox" data-cash-print-select="${Number(row.mouvement_id)}" aria-label="Sélectionner la pièce du mouvement ${Number(row.mouvement_id)}"${selectedCashMovementReceipts.has(Number(row.mouvement_id))?' checked':''}></td><td>${escapeHtml(dateLabel(row.movement_date))}</td><td>${escapeHtml(row.cash_name)}</td><td>${escapeHtml(row.type==='ENTREE'?'Entrée':'Sortie')}</td><td>${escapeHtml(row.payment_mode||'Caisse')}</td><td>${escapeHtml([row.reason||'—',row.client_name?`Client : ${row.client_name}`:'',row.dette_telephone?`Téléphone : ${row.dette_telephone}`:'',row.dette_description||'',row.dette_montant_impute?`Imputé sur la dette : ${moneyCurrencyLabel(row.dette_montant_impute,row.dette_monais)}`:''].filter(Boolean).join(' · '))}</td><td>${row.invoice_no?escapeHtml(row.invoice_no):row.reference_id?`#${Number(row.reference_id)}`:'—'}</td><td>${moneyCurrencyLabel(row.amount,row.monais)}</td></tr>`).join(''):'<tr><td colspan="8">Aucun mouvement de caisse enregistré.</td></tr>';const currencySummary=new Map((movementResult.summary||[]).map(item=>[item.monais,{entrees:Number(item.entrees),sorties:Number(item.sorties),operations:Number(item.operations)}]));let summaryBox=movementBody.closest('.panel').querySelector('#cash-currency-summary');if(!summaryBox){summaryBox=document.createElement('div');summaryBox.id='cash-currency-summary';summaryBox.style.overflow='auto';movementBody.closest('.panel').querySelector('.panel-header').after(summaryBox);}summaryBox.innerHTML=currencySummary.size?`<table class="data-table"><thead><tr><th>Monnaie</th><th>Total entrées</th><th>Total sorties</th><th>Solde net</th><th>Opérations</th></tr></thead><tbody>${[...currencySummary].map(([currency,item])=>`<tr><td>${escapeHtml(currency)}</td><td>${moneyCurrencyLabel(item.entrees,currency)}</td><td>${moneyCurrencyLabel(item.sorties,currency)}</td><td><strong>${moneyCurrencyLabel(item.entrees-item.sorties,currency)}</strong></td><td>${item.operations}</td></tr>`).join('')}</tbody></table>`:'<p class="panel-subtitle">Aucun mouvement enregistré.</p>';showPagination(movementBody,'cash-movements',movementResult.pagination,next=>loadCashRows(page,next,externalPage,debtPage));}const externalBody=document.getElementById('external-payment-rows');if(externalBody){externalBody.innerHTML=externalPayments.length?externalPayments.map(payment=>`<tr data-report-date="${escapeHtml(String(payment.payment_date).slice(0,10))}" data-search-text="${escapeHtml([payment.counterparty||'',payment.reference||'',payment.document_no||'',payment.payment_mode||'',payment.monais||''].join(' '))}"><td>${escapeHtml(dateLabel(payment.payment_date))}</td><td>${escapeHtml(payment.operation)}</td><td>${escapeHtml(payment.document_no)}</td><td>${escapeHtml(payment.counterparty||'—')}</td><td>${escapeHtml(payment.branch_name)}</td><td>${escapeHtml(payment.payment_mode)}</td><td>${escapeHtml(payment.reference||'—')}</td><td>${moneyCurrencyLabel(payment.amount,payment.monais)}</td></tr>`).join(''):'<tr><td colspan="8">Aucun paiement externe enregistré.</td></tr>';showPagination(externalBody,'external-payments',paymentResult.pagination,next=>loadCashRows(page,movementPage,next,debtPage)); }
    const debtBody=document.getElementById('cash-debt-rows');
    if(debtBody){
      debtBody.innerHTML=debtResult.rows.length?debtResult.rows.map(debt=>`<tr data-report-date="${escapeHtml(String(debt.date_dette).slice(0,10))}" data-search-text="${escapeHtml([debt.beneficiaire,debt.telephone||'',debt.description||'',debt.branch_name,debt.monais,debt.statut].join(' '))}"><td>${escapeHtml(debt.beneficiaire)}</td><td>${escapeHtml(debt.telephone||'—')} ${whatsAppContactMarkup(debt.telephone, `Contacter ${debt.beneficiaire} sur WhatsApp`, cashDebtReminderMessage(debt))}</td><td>${escapeHtml(debt.branch_name)}</td><td>${escapeHtml(dateLabel(debt.date_dette))}</td><td>${escapeHtml(debt.description||'—')}</td><td>${moneyCurrencyLabel(debt.montant,debt.monais)}</td><td>${moneyCurrencyLabel(debt.montant_rembourse,debt.monais)}</td><td><strong>${moneyCurrencyLabel(debt.solde_restant,debt.monais)}</strong></td><td>${debt.statut==='REMBOURSEE'?'<span class="status success">Remboursée</span>':'<span class="status warning">En cours</span>'}</td><td>${debt.statut!=='REMBOURSEE'&&hasAccess('modifier_caisse')?`<button type="button" data-cash-debt-pay="${Number(debt.dette_id)}" data-debt-name="${escapeHtml(debt.beneficiaire)}" data-debt-branch="${Number(debt.succursale_id)}" data-debt-currency="${escapeHtml(debt.monais)}" data-debt-balance="${Number(debt.solde_restant)}">Remboursement</button>`:'—'}</td></tr>`).join(''):'<tr><td colspan="10">Aucune dette accordée.</td></tr>';
      const debtSummary=document.getElementById('cash-debt-summary');
      debtSummary.innerHTML=debtResult.summary.length?`<div style="overflow:auto"><table class="data-table"><thead><tr><th>Monnaie</th><th>Dettes</th><th>Total prêté</th><th>Total remboursé</th><th>Solde restant</th></tr></thead><tbody>${debtResult.summary.map(summary=>`<tr><td>${escapeHtml(summary.monais)}</td><td>${Number(summary.dettes)}</td><td>${moneyCurrencyLabel(summary.montant_total,summary.monais)}</td><td>${moneyCurrencyLabel(summary.montant_rembourse,summary.monais)}</td><td><strong>${moneyCurrencyLabel(summary.solde_restant,summary.monais)}</strong></td></tr>`).join('')}</tbody></table></div>`:'<p class="panel-subtitle">Aucune dette sur cette période.</p>';
      showPagination(debtBody,'cash-debts',debtResult.pagination,next=>loadCashRows(page,movementPage,externalPage,next));
    }
    const cashSummaryBox=document.getElementById('cash-currency-summary');
    if(cashSummaryBox){
      const balanceByCurrency=new Map((movementResult.summary||[]).map(item=>[item.monais,Number(item.solde)]));
      const balanceHeader=cashSummaryBox.querySelector('thead th:nth-child(4)');
      if(balanceHeader)balanceHeader.textContent='Solde actuel (ouvert)';
      cashSummaryBox.querySelectorAll('tbody tr').forEach(row=>{const currency=row.cells[0]?.textContent||'';if(balanceByCurrency.has(currency)&&row.cells[3])row.cells[3].textContent=moneyCurrencyLabel(balanceByCurrency.get(currency),currency);});
    }
    addSalePaymentReceiptActions(document.getElementById('cash-movement-rows'), movementResult.rows);
    const cashMovementRowsBody = document.getElementById('cash-movement-rows');
    movementResult.rows.forEach((movement, index) => {
      const row = cashMovementRowsBody?.rows[index];
      const actionCell = row?.cells[row.cells.length - 1];
      if (!actionCell || !hasAccess('modifier_caisse') || movement.reference_id !== null || movement.dette_id !== null || movement.caisse_statut !== 'OUVERTE') return;
      if (movement.annulation_demande_id || movement.annulation_statut === 'EN_ATTENTE') {
        actionCell.insertAdjacentHTML('beforeend', ` ${statusBadgeMarkup('PENDING')}`);
        return;
      }
      if (movement.annulation_statut === 'APPROUVEE') {
        actionCell.insertAdjacentHTML('beforeend', ' <span class="status danger">Annulée</span>');
        return;
      }
      actionCell.insertAdjacentHTML('beforeend', ` <button type="button" class="icon-action-button icon-action-danger" title="Demander l’annulation de cette opération" aria-label="Demander l’annulation de l’opération ${Number(movement.mouvement_id)}" data-cash-cancellation-request="${Number(movement.mouvement_id)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16m-14 0 1 14h10l1-14M9 7V4h6v3m-5 4v6m4-6v6"/></svg></button>`);
    });
    addSalePaymentReceiptActions(document.getElementById('external-payment-rows'), externalPayments);
    ensureBankPanels();await loadBanks();ensureExchangeRatePanel();await loadExchangeRates();renderModuleNavigation();setBranchColumnVisibility(container,isCompanyWideReport());
    if(hasAccess('modifier_caisse'))loadPendingSales(1, searchParams);
    filterCurrentReport();
  } catch (error) { showLoadError('cash-rows', error, 9); }
}
async function loadPendingSales(page = 1, params = {}) {
  let panel = document.getElementById('pending-sales-panel');
  if (!panel) {
    const journal = document.getElementById('cash-movement-rows')?.closest('.panel');
    if (!journal) return;
    panel = document.createElement('section');
    panel.id = 'pending-sales-panel';
    panel.className = 'panel';
    panel.innerHTML = '<div class="panel-header"><div><h2>Ventes à encaisser</h2><p class="panel-subtitle">Consultez les factures en attente et enregistrez leurs paiements par monnaie.</p></div></div><div style="overflow:auto"><table class="data-table"><thead><tr><th>Facture</th><th>Client</th><th>Vendeur</th><th>Date</th><th>Totaux par monnaie</th><th>Déjà payé</th><th>Reste à payer</th><th>Actions</th></tr></thead><tbody id="pending-sale-rows"><tr><td colspan="8">Chargement…</td></tr></tbody></table></div>';
    journal.before(panel);
  }

  const body = panel.querySelector('#pending-sale-rows');
  try {
    const result = await fetchReportPage('pending-sales', page, params);
    panel.querySelector('h2').textContent = `Ventes à encaisser (${result.pagination.total})`;
    body.innerHTML = result.rows.length ? result.rows.map(sale => {
      const dueBalances = saleCurrencyDueBalances(sale);
      const payableBalances = dueBalances.filter(balance => balance.due > 0).map(balance => ({monais:balance.monais || '', due:balance.due}));
      const paymentButton = payableBalances.length ? `<button type="button" data-sale-pay-cash="${Number(sale.vente_id)}" data-sale-balances="${escapeHtml(JSON.stringify(payableBalances))}" data-sale-branch="${Number(sale.succursale_id)}" data-sale-invoice-no="${escapeHtml(sale.invoice_no)}">Payer la facture</button>` : '';
      const editButton = sale.status === 'PENDING' && Number(sale.amount_paid) <= 0 && hasAccess('modifier_ventes') ? `<button type="button" title="Modifier la facture avant paiement" aria-label="Modifier la facture avant paiement" data-sale-edit="${Number(sale.vente_id)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"/></svg></button>` : '';
      return `<tr><td>${escapeHtml(sale.invoice_no)}</td><td>${escapeHtml(sale.client_name || 'Client comptoir')}</td><td>${escapeHtml(sale.seller || '—')}</td><td>${escapeHtml(dateLabel(sale.sale_date))}</td><td>${saleCurrencyAmounts(sale,'total_amount')}</td><td>${saleCurrencyAmounts(sale,'amount_paid')}</td><td><strong>${dueBalances.map(balance => moneyCurrencyLabel(balance.due,balance.monais)).join(' · ')}</strong></td><td>${editButton}<button type="button" data-sale-view="${Number(sale.vente_id)}">Voir</button> ${paymentButton}</td></tr>`;
    }).join('') : '<tr><td colspan="8">Aucune vente en attente de paiement.</td></tr>';
    showPagination(body, 'pending-sales', result.pagination, loadPendingSales);
    filterCurrentReport();
  } catch (error) {
    body.innerHTML = `<tr><td colspan="8">${escapeHtml(error.message)}</td></tr>`;
  }
}
async function openCashForm(reopenCash=null){
  if(!hasAccess('creer_caisse'))return;
  const branches=branchOptions.length?branchOptions:sessionUser?.succursale_id?[{succursale_id:sessionUser.succursale_id,name:sessionUser.branch_name||'Ma succursale'}]:[];
  let currencies=[],modes=[],banks=[];
  try{
    const [currencyResponse,modeResponse,bankResponse]=await Promise.all([
      fetch('../backend/public/auth.php?action=currencies',{credentials:'include',cache:'no-store'}),
      fetch('../backend/public/auth.php?action=payment-modes',{credentials:'include',cache:'no-store'}),
      fetch('../backend/public/auth.php?action=banks',{credentials:'include',cache:'no-store'})
    ]);
    const currencyResult=await readJson(currencyResponse),modeResult=await readJson(modeResponse),bankResult=await readJson(bankResponse);
    if(!currencyResponse.ok||!currencyResult.success)throw new Error(currencyResult.message||'Chargement des monnaies impossible.');
    if(!modeResponse.ok||!modeResult.success)throw new Error(modeResult.message||'Chargement des modes impossible.');
    if(!bankResponse.ok||!bankResult.success)throw new Error(bankResult.message||'Chargement des banques impossible.');
    currencies=(currencyResult.data||[]).filter(currency=>String(currency.type_monais||'').trim()!=='');modes=modeResult.data||[];banks=bankResult.data||[];
    if(!currencies.length||!modes.length)throw new Error('Définissez une monnaie et un mode de paiement avant d’ouvrir une caisse.');
  }catch(error){showToast(error.message);return;}
  const branchesHtml=branches.map(branch=>`<option value="${Number(branch.succursale_id)}" ${Number(branch.succursale_id)===Number(reopenCash?.succursale_id)?'selected':''}>${escapeHtml(branch.name)}</option>`).join('');
  const modal=document.createElement('div');modal.className='entity-modal';
  modal.innerHTML=`<section class="entity-dialog"><h2>${reopenCash?'Ouvrir à nouveau la caisse':'Ouvrir une caisse'}</h2><form class="entity-form"><label class="full">Nom de la caisse<input name="name" required maxlength="100" placeholder="Ex. Caisse principale" value="${escapeHtml(reopenCash?.name||'')}"></label><label>Succursale<select name="succursale_id" required>${branchesHtml}</select></label><label>Monnaie de la caisse<select name="type_monais" required><option value="" ${reopenCash?'':'selected'} disabled>Choisir une monnaie</option>${currencies.map(currency=>`<option value="${escapeHtml(currency.type_monais)}" ${String(currency.type_monais)===String(reopenCash?.monais)?'selected':''}>${escapeHtml(currency.type_monais)} (${escapeHtml(currency.description||currency.type_monais)})</option>`).join('')}</select></label><label>Mode de paiement<select name="mode_paiement_id" required ${reopenCash?'disabled':''}>${modes.map(mode=>`<option value="${Number(mode.mode_paiement_id)}" data-mode-code="${escapeHtml(mode.code)}" ${Number(mode.mode_paiement_id)===Number(reopenCash?.mode_paiement_id)?'selected':''}>${escapeHtml(mode.name)}</option>`).join('')}</select></label><label class="full" data-open-cash-bank-label hidden>Banque<select name="banque_id"><option value="">Choisir une banque</option>${banks.map(bank=>`<option value="${Number(bank.banque_id)}" ${Number(bank.banque_id)===Number(reopenCash?.banque_id)?'selected':''}>${escapeHtml(bank.name)}${bank.account_number?` · ${escapeHtml(bank.account_number)}`:''}</option>`).join('')}</select><small data-open-cash-no-banks ${banks.length?'hidden':''}>Créez d’abord une banque dans le module Caisse.</small></label><label class="full">Solde d’ouverture<input name="solde_ouverture" type="number" min="0" step="0.01" value="0" required></label><div class="entity-modal-actions full"><button type="button" class="modal-cancel">Annuler</button><button class="modal-submit">Ouvrir la caisse</button></div></form></section>`;
  document.body.appendChild(modal);
  const form=modal.querySelector('form'),modeSelect=form.elements.namedItem('mode_paiement_id'),bankLabel=modal.querySelector('[data-open-cash-bank-label]'),bankSelect=form.elements.namedItem('banque_id'),submit=form.querySelector('.modal-submit');
  hideFixedBranchChoice(form.elements.namedItem('succursale_id'));
  const syncMode=()=>{const needsBank=modeSelect.selectedOptions[0]?.dataset.modeCode==='BANK';bankLabel.hidden=!needsBank;bankSelect.required=needsBank;bankSelect.disabled=!needsBank;modal.querySelector('[data-open-cash-no-banks]').hidden=banks.length>0;submit.disabled=needsBank&&!banks.length;};
  modeSelect.addEventListener('change',syncMode);syncMode();modal.querySelector('.modal-cancel').addEventListener('click',()=>modal.remove());
  form.addEventListener('submit',async event=>{event.preventDefault();submit.disabled=true;const data=Object.fromEntries(new FormData(form));if(reopenCash)data.mode_paiement_id=Number(reopenCash.mode_paiement_id);data.banque_id=data.banque_id?Number(data.banque_id):null;try{const response=await fetch('../backend/public/auth.php?action=open-cash',{method:'POST',headers:{'Content-Type':'application/json'},credentials:'include',body:JSON.stringify(data)});const result=await readJson(response);if(!response.ok||!result.success)throw new Error(result.message||'Ouverture impossible.');modal.remove();showCashConfirmation(reopenCash?'La caisse a été rouverte avec succès.':'La caisse a été ouverte avec succès.');loadCashRows();}catch(error){submit.disabled=false;showToast(error.message);}});
}
async function openCashTransferForm() {
  if (!hasAccess('modifier_caisse')) return;
  let boxes = [];
  try {
    let page = 1;
    let pages = 1;
    while (page <= pages) {
      const result = await fetchReportPage('cashboxes-list', page, {}, 100);
      boxes.push(...result.rows);
      pages = result.pagination.pages;
      page++;
    }
  } catch (error) {
    showToast(error.message);
    return;
  }
  boxes = boxes.filter(box => box.statut === 'OUVERTE');
  if (boxes.length < 2) {
    showToast('Ouvrez au moins deux caisses avant de convertir un montant.');
    return;
  }

  const modal = document.createElement('div');
  modal.className = 'entity-modal';
  modal.innerHTML = `<section class="entity-dialog"><h2>Convertir entre deux caisses</h2><p class="panel-subtitle">Le taux configuré de l’entreprise sera utilisé. Les soldes des deux caisses seront ajustés ensemble.</p><form class="entity-form"><label class="full">Caisse source<select name="source_caisse_id" required>${boxes.map(box => `<option value="${Number(box.caisse_id)}" data-currency="${escapeHtml(box.monais)}">${escapeHtml(box.name)} · ${escapeHtml(branchOptions.find(branch => Number(branch.succursale_id) === Number(box.succursale_id))?.name || '')} · ${moneyCurrencyLabel(box.solde_courant, box.monais)}</option>`).join('')}</select></label><label class="full">Caisse destinataire<select name="target_caisse_id" required></select></label><label class="full">Montant à convertir<input name="amount" type="number" min="0.01" step="0.01" required></label><p class="panel-subtitle full" data-cash-transfer-preview aria-live="polite">Choisissez les caisses et saisissez un montant pour afficher le calcul.</p><div class="entity-modal-actions full"><button type="button" class="modal-cancel">Annuler</button><button class="modal-submit" disabled>Confirmer la conversion</button></div></form></section>`;
  document.body.appendChild(modal);
  const form = modal.querySelector('form');
  addPhoneNormalizationHints(form);
  const source = form.elements.namedItem('source_caisse_id');
  const target = form.elements.namedItem('target_caisse_id');
  const amount = form.elements.namedItem('amount');
  const preview = modal.querySelector('[data-cash-transfer-preview]');
  const submit = form.querySelector('.modal-submit');
  let quoteRequest = 0;
  const updateTargets = () => {
    const selectedBox = boxes.find(box => Number(box.caisse_id) === Number(source.value));
    const previousTarget = target.value;
    const availableTargets = boxes.filter(box => Number(box.caisse_id) !== Number(source.value) && box.monais !== selectedBox?.monais);
    target.innerHTML = availableTargets.map(box => `<option value="${Number(box.caisse_id)}">${escapeHtml(box.name)} · ${escapeHtml(branchOptions.find(branch => Number(branch.succursale_id) === Number(box.succursale_id))?.name || '')} · ${moneyCurrencyLabel(box.solde_courant, box.monais)}</option>`).join('');
    if (availableTargets.some(box => String(box.caisse_id) === previousTarget)) target.value = previousTarget;
    refreshQuote();
  };
  const refreshQuote = async () => {
    const requestId = ++quoteRequest;
    const enteredAmount = Number(amount.value);
    submit.disabled = true;
    if (!target.value || !Number.isFinite(enteredAmount) || enteredAmount <= 0) {
      preview.textContent = 'Saisissez un montant positif et choisissez deux monnaies différentes.';
      return;
    }
    preview.textContent = 'Calcul du taux…';
    try {
      const query = new URLSearchParams({action:'cash-transfer-preview',source_caisse_id:source.value,target_caisse_id:target.value,amount:String(enteredAmount)});
      const response = await fetch(`../backend/public/auth.php?${query}`, {credentials:'include'});
      const result = await readJson(response);
      if (!response.ok || !result.success) throw new Error(result.message || 'Aperçu de conversion impossible.');
      if (requestId !== quoteRequest) return;
      const quote = result.data;
      preview.textContent = `${moneyCurrencyLabel(enteredAmount, quote.source_currency)} seront retirés de la caisse source. ${moneyCurrencyLabel(quote.converted_amount, quote.target_currency)} seront ajoutés à la caisse destinataire. Taux appliqué : 1 ${quote.source_currency} = ${Number(quote.rate).toLocaleString('fr-FR',{maximumFractionDigits:10})} ${quote.target_currency}.`;
      submit.disabled = false;
    } catch (error) {
      if (requestId !== quoteRequest) return;
      preview.textContent = error.message;
    }
  };
  source.addEventListener('change', updateTargets);
  target.addEventListener('change', refreshQuote);
  amount.addEventListener('input', refreshQuote);
  modal.querySelector('.modal-cancel').addEventListener('click', () => modal.remove());
  updateTargets();
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (submit.disabled) return;
    const enteredAmount = Number(amount.value);
    if (!window.confirm(`Confirmer le transfert de ${moneyCurrencyLabel(enteredAmount, source.selectedOptions[0]?.dataset.currency)} vers la caisse destinataire au taux affiché ?`)) return;
    submit.disabled = true;
    try {
      const response = await fetch('../backend/public/auth.php?action=cash-transfer', {method:'POST',headers:{'Content-Type':'application/json'},credentials:'include',body:JSON.stringify({source_caisse_id:Number(source.value),target_caisse_id:Number(target.value),amount:enteredAmount})});
      const result = await readJson(response);
      if (!response.ok || !result.success) throw new Error(result.message || 'Conversion impossible.');
      modal.remove();
      showCashConfirmation(`Conversion enregistrée : ${moneyCurrencyLabel(result.data.source_amount, result.data.source_currency)} → ${moneyCurrencyLabel(result.data.converted_amount, result.data.target_currency)}.`);
      loadCashRows();
    } catch (error) {
      preview.textContent = error.message;
      submit.disabled = false;
    }
  });
}
async function openCashMovementForm(type = 'ENTREE') {
  if (!hasAccess('modifier_caisse')) return;
  let boxes = [];
  let banks = [];
  try {
    let page = 1;
    let pages = 1;
    while (page <= pages) {
      const result = await fetchReportPage('cashboxes-list', page);
      boxes.push(...result.rows);
      pages = result.pagination.pages;
      page++;
    }
    boxes = boxes.filter(cashbox => cashbox.statut === 'OUVERTE');
    const response = await fetch('../backend/public/auth.php?action=banks', {credentials: 'include'});
    const result = await readJson(response);
    if (!response.ok || !result.success) throw new Error(result.message || 'Chargement des banques impossible.');
    banks = result.data || [];
  } catch (error) {
    showToast(error.message);
    return;
  }
  if (!boxes.length) {
    showToast('Ouvrez une caisse avant d’enregistrer un mouvement.');
    return;
  }

  const isEntry = type === 'ENTREE';
  const modal = document.createElement('div');
  modal.className = 'entity-modal';
  modal.innerHTML = `<section class="entity-dialog"><h2>${isEntry ? 'Entrée manuelle en caisse' : 'Sortie manuelle de caisse'}</h2><form class="entity-form"><input type="hidden" name="type" value="${type}"><label class="full">Caisse<select name="caisse_id" required>${boxes.map(cashbox => `<option value="${Number(cashbox.caisse_id)}" data-mode-code="${escapeHtml(cashbox.payment_mode_code)}" data-bank-id="${Number(cashbox.banque_id || 0)}">${escapeHtml(cashbox.name)} · ${escapeHtml(cashbox.payment_mode)} · ${escapeHtml(cashbox.monais)}</option>`).join('')}</select></label><label class="full" data-manual-bank-label>Banque<select name="banque_id">${banks.map(bank => `<option value="${Number(bank.banque_id)}">${escapeHtml(bank.name)}${bank.account_number ? ` · ${escapeHtml(bank.account_number)}` : ''}</option>`).join('')}</select><small data-manual-no-banks ${banks.length ? 'hidden' : ''}>Créez d’abord une banque dans le module Caisse.</small></label><label class="full">Montant<input name="amount" type="number" min="0.01" step="0.01" required></label><label class="full">Motif<input name="reason" maxlength="150" required placeholder="${isEntry ? 'Ex. Dépôt, autre revenu…' : 'Ex. Dépense, retrait…'}"></label><div class="entity-modal-actions full"><button type="button" class="modal-cancel">Annuler</button><button class="modal-submit ${isEntry ? 'cash-submit-in' : 'cash-submit-out'}">${isEntry ? '＋ Enregistrer l’entrée' : '－ Enregistrer la sortie'}</button></div></form></section>`;
  document.body.appendChild(modal);

  const form = modal.querySelector('form');
  const cashSelect = form.elements.namedItem('caisse_id');
  const bankLabel = modal.querySelector('[data-manual-bank-label]');
  const bankSelect = form.elements.namedItem('banque_id');
  const submit = form.querySelector('.modal-submit');
  const bankReferenceLabel = document.createElement('label');
  bankReferenceLabel.className = 'full';
  bankReferenceLabel.innerHTML = '<span>Référence de l’opération bancaire</span><input name="bank_reference" maxlength="120" placeholder="N° de virement ou reçu">';
  bankLabel.after(bankReferenceLabel);
  const bankReference = bankReferenceLabel.querySelector('input');
  const syncCash = () => {
    const selected = cashSelect.selectedOptions[0];
    const isBank = selected?.dataset.modeCode === 'BANK';
    const linkedBank = selected?.dataset.bankId || '';
    if (linkedBank) bankSelect.value = linkedBank;
    bankLabel.hidden = !isBank;
    bankSelect.required = isBank;
    bankSelect.disabled = !isBank || Boolean(linkedBank);
    bankReferenceLabel.hidden = !isBank;
    bankReference.required = isBank;
    bankReference.disabled = !isBank;
    submit.disabled = isBank && !banks.length;
  };
  cashSelect.addEventListener('change', syncCash);
  syncCash();
  modal.querySelector('.modal-cancel').addEventListener('click', () => modal.remove());
  form.addEventListener('submit', async event => {
    event.preventDefault();
    submit.disabled = true;
    const data = Object.fromEntries(new FormData(form));
    data.banque_id = Number(cashSelect.selectedOptions[0]?.dataset.bankId || data.banque_id || 0) || null;
    try {
      const response = await fetch('../backend/public/auth.php?action=create-cash-movement', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        credentials: 'include',
        body: JSON.stringify(data)
      });
      const result = await readJson(response);
      if (!response.ok || !result.success) throw new Error(result.message || 'Enregistrement impossible.');
      modal.remove();
      showCashConfirmation(isEntry ? 'Entrée manuelle enregistrée avec succès.' : 'Sortie manuelle enregistrée avec succès.');
      loadCashRows();
    } catch (error) {
      submit.disabled = false;
      showToast(error.message);
    }
  });
}
async function openCashDebtForm(debt = null) {
  let cashboxes = [];
  let banks = [];
  let exchangeRates = {};
  try {
    let page = 1;
    let pages = 1;
    while (page <= pages) {
      const result = await fetchReportPage('cashboxes-list', page);
      cashboxes.push(...result.rows);
      pages = result.pagination.pages;
      page++;
    }
    cashboxes = cashboxes.filter(box => box.statut === 'OUVERTE' &&
      (!debt || Number(box.succursale_id) === Number(debt.succursale_id)));
    if (debt) {
      const ratesResponse = await fetch('../backend/public/auth.php?action=exchange-rates', {credentials:'include'});
      const ratesResult = await readJson(ratesResponse);
      if (!ratesResponse.ok || !ratesResult.success) throw new Error(ratesResult.message || 'Chargement des taux de change impossible.');
      exchangeRates = Object.fromEntries((ratesResult.data?.rates || []).map(rate => [rate.monais, Number(rate.taux_vers_reference)]));
    }
    const response = await fetch('../backend/public/auth.php?action=banks', {credentials:'include'});
    const result = await readJson(response);
    if (!response.ok || !result.success) throw new Error(result.message || 'Chargement des banques impossible.');
    banks = result.data || [];
  } catch (error) {
    showToast(error.message);
    return;
  }
  if (!cashboxes.length) {
    showToast(debt ? 'Aucune caisse ouverte de la bonne succursale et monnaie.' : 'Ouvrez une caisse avant d’enregistrer une dette.');
    return;
  }
  const isPayment = Boolean(debt);
  if (isPayment && (!Number.isFinite(exchangeRates[debt.monais]) || exchangeRates[debt.monais] <= 0)) {
    showToast(`Aucun taux de change configuré pour la monnaie ${debt.monais}.`);
    return;
  }
  cashboxes = cashboxes.filter(box => !isPayment ||
    (Number.isFinite(exchangeRates[box.monais]) && exchangeRates[box.monais] > 0));
  if (!cashboxes.length) {
    showToast('Aucune caisse ouverte avec une monnaie ayant un taux de change configuré.');
    return;
  }
  const modal = document.createElement('div');
  modal.className = 'entity-modal';
  modal.innerHTML = `<section class="entity-dialog"><h2>${isPayment ? `Remboursement · ${escapeHtml(debt.beneficiaire)}` : 'Enregistrer une dette accordée'}</h2>${isPayment ? `<p class="panel-subtitle">Solde restant : ${moneyCurrencyLabel(debt.solde_restant,debt.monais)}</p>` : ''}<form class="entity-form">${isPayment ? `<input type="hidden" name="dette_id" value="${Number(debt.dette_id)}">` : `<label class="full">Nom du bénéficiaire<input name="beneficiaire" maxlength="120" required></label><label class="full">Téléphone (facultatif)<input name="telephone" maxlength="40"><small>Si le numéro commence par 0, il sera enregistré avec +243 à la place du premier 0.</small></label><label class="full">Description / motif (facultatif)<textarea name="description" maxlength="500" rows="3"></textarea></label>`}<label class="full">Caisse<select name="caisse_id" required>${cashboxes.map(box=>`<option value="${Number(box.caisse_id)}" data-currency="${escapeHtml(box.monais)}" data-mode-code="${escapeHtml(box.payment_mode_code)}" data-bank-id="${Number(box.banque_id||0)}">${escapeHtml(box.name)} · ${escapeHtml(branchOptions.find(branch=>Number(branch.succursale_id)===Number(box.succursale_id))?.name||`ID ${Number(box.succursale_id)}`)} · ${escapeHtml(box.payment_mode)} · ${escapeHtml(box.monais)} · Solde ${moneyCurrencyLabel(box.solde_courant,box.monais)}</option>`).join('')}</select></label><label class="full" data-debt-bank-label>Banque<select name="banque_id">${banks.map(bank=>`<option value="${Number(bank.banque_id)}">${escapeHtml(bank.name)}${bank.account_number?` · ${escapeHtml(bank.account_number)}`:''}</option>`).join('')}</select><small ${banks.length?'hidden':''}>Créez d’abord une banque dans le module Caisse.</small></label><label class="full" data-debt-reference-label>Référence bancaire<input name="bank_reference" maxlength="120" placeholder="N° de virement ou reçu"></label><label class="full">${isPayment?'Montant reçu':'Montant prêté'}<input name="montant" type="number" min="0.01" step="0.01" required></label>${isPayment?'<p class="panel-subtitle full" data-debt-conversion></p>':''}<div class="entity-modal-actions full"><button type="button" class="modal-cancel">Annuler</button><button class="modal-submit cash-submit-out">${isPayment?'Enregistrer le remboursement':'Enregistrer le prêt'}</button></div></form></section>`;
  document.body.appendChild(modal);
  const form = modal.querySelector('form');
  const cashSelect = form.elements.namedItem('caisse_id');
  const bankLabel = modal.querySelector('[data-debt-bank-label]');
  const referenceLabel = modal.querySelector('[data-debt-reference-label]');
  const bankSelect = form.elements.namedItem('banque_id');
  const referenceInput = form.elements.namedItem('bank_reference');
  const amountInput = form.elements.namedItem('montant');
  let conversionLabel = modal.querySelector('[data-debt-conversion]');
  if (!conversionLabel) {
    conversionLabel = document.createElement('p');
    conversionLabel.className = 'panel-subtitle full';
    conversionLabel.dataset.debtConversion = '';
    amountInput.closest('label')?.after(conversionLabel);
  }
  const submit = form.querySelector('.modal-submit');
  const syncCash = () => {
    const selected = cashSelect.selectedOptions[0];
    const receivedCurrency = selected?.dataset.currency;
    const isBank = selected?.dataset.modeCode === 'BANK';
    const linkedBank = selected?.dataset.bankId || '';
    const availableCash = Math.max(0, Number(cashboxes.find(box => Number(box.caisse_id) === Number(cashSelect.value))?.solde_courant || 0));
    const maxCashAmount = Math.floor((availableCash + 1e-8) * 100) / 100;
    if (linkedBank) bankSelect.value = linkedBank;
    bankLabel.hidden = !isBank;
    bankSelect.required = isBank;
    bankSelect.disabled = !isBank || Boolean(linkedBank);
    referenceLabel.hidden = !isBank;
    referenceInput.required = isBank;
    referenceInput.disabled = !isBank;
    if (isPayment) {
      const exchangeRate = exchangeRates[receivedCurrency] / exchangeRates[debt.monais];
      const hasValidRate = Number.isFinite(exchangeRate) && exchangeRate > 0;
      const maxByDebt = hasValidRate
        ? Math.floor((Math.max(0, Number(debt.solde_restant)) / exchangeRate + 1e-8) * 100) / 100
        : 0;
      const maxReceived = Math.min(maxByDebt, maxCashAmount);
      amountInput.max = maxReceived.toFixed(2);
      const receivedAmount = Number(amountInput.value);
      const appliedAmount = hasValidRate && Number.isFinite(receivedAmount) ? Math.round(receivedAmount * exchangeRate * 100) / 100 : 0;
      const invalidAmount = amountInput.value !== '' && (!Number.isFinite(receivedAmount) || receivedAmount < 0.01 || receivedAmount > maxReceived);
      submit.disabled = (isBank && !banks.length) || !hasValidRate || maxReceived < 0.01 || invalidAmount;
      conversionLabel.textContent = hasValidRate
        ? `Monnaie reçue : ${receivedCurrency} · Taux appliqué : ${exchangeRate.toFixed(6)} · Montant imputé à la dette : ${moneyCurrencyLabel(appliedAmount, debt.monais)} · Maximum selon la dette et le solde disponible : ${moneyCurrencyLabel(maxReceived, receivedCurrency)}`
        : `Aucun taux valide n’est configuré pour convertir ${receivedCurrency} en ${debt.monais}.`;
    } else {
      amountInput.max = maxCashAmount.toFixed(2);
      const enteredAmount = Number(amountInput.value);
      const invalidAmount = amountInput.value !== '' && (!Number.isFinite(enteredAmount) || enteredAmount < 0.01 || enteredAmount > maxCashAmount);
      submit.disabled = (isBank && !banks.length) || maxCashAmount < 0.01 || invalidAmount;
      conversionLabel.textContent = `Montant maximum du prêt selon le solde disponible : ${moneyCurrencyLabel(maxCashAmount, receivedCurrency)}.`;
    }
  };
  cashSelect.addEventListener('change', syncCash);
  amountInput.addEventListener('input', syncCash);
  syncCash();
  modal.querySelector('.modal-cancel').addEventListener('click', () => modal.remove());
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(form));
    data.montant = Number(data.montant);
    data.caisse_id = Number(data.caisse_id);
    data.monais_recue = cashSelect.selectedOptions[0]?.dataset.currency || '';
    data.banque_id = Number(cashSelect.selectedOptions[0]?.dataset.bankId || data.banque_id || 0) || null;
    submit.disabled = true;
    try {
      const action = isPayment ? 'pay-cash-debt' : 'create-cash-debt';
      const response = await fetch(`../backend/public/auth.php?action=${action}`, {method:'POST',headers:{'Content-Type':'application/json'},credentials:'include',body:JSON.stringify(data)});
      const result = await readJson(response);
      if (!response.ok || !result.success) throw new Error(result.message || 'Enregistrement impossible.');
      modal.remove();
      showCashConfirmation(isPayment ? 'Remboursement de dette enregistré avec succès.' : 'Dette enregistrée et sortie débitée de la caisse.');
      loadCashRows();
    } catch (error) {
      submit.disabled = false;
      showToast(error.message);
    }
  });
}
function whatsAppContactMarkup(phone, label, message = '') {
  const enteredNumber = String(phone || '').trim();
  const normalizedNumber = enteredNumber.startsWith('0') ? `+243${enteredNumber.slice(1)}` : enteredNumber;
  const number = normalizedNumber.replace(/\D/g, '');
  if (number.length < 7) return '';
  const messageQuery = message ? `?text=${encodeURIComponent(message)}` : '';
  const href = escapeHtml(`https://wa.me/${number}${messageQuery}`);
  return `<a href="${href}" target="_blank" rel="noopener noreferrer" title="${escapeHtml(label)}" aria-label="${escapeHtml(label)}" style="display:inline-flex;vertical-align:middle;color:#168a52;margin-left:6px"><svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 11.5a8.5 8.5 0 0 1-12.6 7.4L4 20l1.1-3.2A8.5 8.5 0 1 1 20 11.5Z"/><path d="M9 8.5c.3-.5.6-.5.9-.5l.7 1.6c.1.2 0 .4-.2.6l-.5.5c.5 1 1.3 1.8 2.3 2.3l.5-.5c.2-.2.4-.3.6-.2l1.6.7c0 .3 0 .6-.5.9-.6.4-1.2.5-1.8.3-2.3-.7-4-2.4-4.7-4.7-.2-.6-.1-1.2.3-1.8Z"/></svg></a>`;
}
function cashDebtReminderMessage(debt) {
  const name = String(debt.beneficiaire || '').trim();
  const date = dateLabel(debt.date_dette);
  const description = String(debt.description || '').trim();
  const reason = description ? `\nMotif : ${description}` : '';
  return `Bonjour ${name}, ceci est un rappel concernant votre dette enregistrée le ${date}.${reason}\nMontant initial : ${moneyCurrencyLabel(debt.montant, debt.monais)}\nDéjà remboursé : ${moneyCurrencyLabel(debt.montant_rembourse, debt.monais)}\nSolde restant : ${moneyCurrencyLabel(debt.solde_restant, debt.monais)}\nMerci de nous contacter pour convenir du remboursement.`;
}
function cashMovementReceiptMarkup(movement, compact = false) {
  const isOut = movement.type === 'SORTIE';
  const isDebtRepayment = movement.dette_operation === 'REMBOURSEMENT' && Number(movement.dette_id) > 0;
  const bankDetails = movement.bank_name
    ? `<p><strong>Banque :</strong> ${escapeHtml(movement.bank_name)}${movement.bank_reference ? ` · <strong>Référence bancaire :</strong> ${escapeHtml(movement.bank_reference)}` : ''}</p>`
    : '';
  const signatures = isOut
    ? `<div class="signature-row"><div>Signature du bénéficiaire</div><div>Signature et cachet du caissier${sessionUser?.enterprise_cachet?`<img class="cash-voucher-stamp" src="${escapeHtml(companyImageUrl(sessionUser.enterprise_cachet))}" alt="Cachet de l’entreprise">`:''}</div></div>`
    : `<div class="signature-row"><div>Signature du déposant</div><div>Signature et cachet du caissier${sessionUser?.enterprise_cachet?`<img class="cash-voucher-stamp" src="${escapeHtml(companyImageUrl(sessionUser.enterprise_cachet))}" alt="Cachet de l’entreprise">`:''}</div></div>`;
  const debtConversion = movement.dette_montant_impute
    ? `<p><strong>Montant imputé à la dette :</strong> ${moneyCurrencyLabel(movement.dette_montant_impute, movement.dette_monais)} · <strong>Taux appliqué :</strong> ${Number(movement.dette_taux_change).toFixed(6)}</p>`
    : '';
  const debtDetails = isDebtRepayment
    ? `<p><strong>Dette N° :</strong> ${Number(movement.dette_id)}</p><p><strong>Payé par :</strong> ${escapeHtml(movement.dette_beneficiaire || '—')}</p>${movement.dette_description ? `<p><strong>Description de la dette :</strong> ${escapeHtml(movement.dette_description)}</p>` : ''}`
    : '';
  const heading = isOut ? 'BON DE SORTIE DE CAISSE' : isDebtRepayment ? 'REÇU DE PAIEMENT' : 'REÇU D’ENTRÉE EN CAISSE';
  const qrPayload = {type:heading, numero:Number(movement.mouvement_id), date:movement.movement_date, caisse:movement.cash_name, succursale:movement.branch_name, mode:movement.payment_mode || 'Caisse', banque:movement.bank_name || null, reference_bancaire:movement.bank_reference || null, montant:Number(movement.amount), monnaie:movement.monais, motif:movement.reason || '', caissier:movement.cashier || ''};
  const qr = documentQrMarkup(movement.branch_id, qrPayload);
  return `<section class="cash-movement-voucher cash-movement-voucher--${isOut?'out':'in'}${compact?' cash-receipt-card':''}"><div class="cash-movement-heading"><div class="cash-movement-company">${companyLogoMarkup()}<div><h1>${heading}</h1><p>${escapeHtml(movement.enterprise_name || sessionUser?.enterprise_name || 'ALBA-GEST')}</p></div></div><strong>N° ${Number(movement.mouvement_id)}</strong></div><div class="cash-movement-details"><p><strong>Date :</strong> ${escapeHtml(dateLabel(movement.movement_date))}</p><p><strong>Caisse :</strong> ${escapeHtml(movement.cash_name)} · ${escapeHtml(movement.monais)}</p><p><strong>Succursale :</strong> ${escapeHtml(movement.branch_name)}</p><p><strong>Mode de paiement :</strong> ${escapeHtml(movement.payment_mode || 'Caisse')}</p>${bankDetails}${debtDetails}<p><strong>Motif :</strong> ${escapeHtml(movement.reason || '—')}</p>${debtConversion}<p><strong>Caissier :</strong> ${escapeHtml(movement.cashier || '—')}</p></div><div class="cash-movement-amount">Montant ${isOut ? 'sorti' : 'reçu'} : ${moneyCurrencyLabel(movement.amount, movement.monais)}</div>${qr}${signatures}</section>`;
}
async function printCashMovementReceipt(movementId, printWindow) {
  if (movementId < 1) throw new Error('Identifiant du mouvement invalide.');
  if (!printWindow || printWindow.closed) throw new Error('La fenêtre d’impression est indisponible.');
  const movement = await fetchReportData('cash-movement-receipt', {mouvement_id: movementId});
  if (movement.type === 'ENTREE' && Number(movement.reference_id) > 0 && /^Paiement vente\b/i.test(String(movement.reason || ''))) {
    const saleData = await fetchReportData('sale-receipt', {vente_id:Number(movement.reference_id)});
    const payments = (saleData.payments || []).filter(payment =>
      payment.payment_type === 'PAYMENT' &&
      Number(payment.cash_id) === Number(movement.cash_id) &&
      String(payment.monais || '').trim().toUpperCase() === String(movement.monais || '').trim().toUpperCase() &&
      Math.abs(Number(payment.amount) - Number(movement.amount)) < 0.01
    );
    const movementTime = new Date(String(movement.movement_date || '').replace(' ', 'T')).getTime();
    const payment = payments.sort((left, right) => {
      const leftTime = new Date(String(left.payment_date || '').replace(' ', 'T')).getTime();
      const rightTime = new Date(String(right.payment_date || '').replace(' ', 'T')).getTime();
      return Math.abs(leftTime - movementTime) - Math.abs(rightTime - movementTime);
    })[0];
    if (!payment) throw new Error('Le paiement associé à ce mouvement de caisse est introuvable.');
    const receiptButton = {dataset:{
      salePaymentReceipt:String(movement.reference_id),
      salePaymentId:String(payment.paiement_id),
      salePaymentAmount:String(payment.amount),
      salePaymentCurrency:String(payment.monais || ''),
      salePaymentDate:String(payment.payment_date || movement.movement_date || ''),
      salePaymentMode:String(payment.payment_mode || movement.payment_mode || 'Caisse'),
      salePaymentReference:String(payment.reference || movement.bank_reference || ''),
      salePaymentNumber:String(payment.paiement_id),
    }};
    await printSalePaymentReceipt(receiptButton, printWindow, saleData);
    return;
  }
  const companyDetails = [
    movement.enterprise_email,
    movement.enterprise_phone,
    movement.enterprise_address,
    movement.rccm ? `RCCM : ${movement.rccm}` : '',
    movement.boite_postale ? `BP : ${movement.boite_postale}` : ''
  ].filter(Boolean).map(escapeHtml).join(' · ');
  const isDebtRepayment = movement.dette_operation === 'REMBOURSEMENT' && Number(movement.dette_id) > 0;
  const title = movement.type === 'SORTIE' ? 'Bon de sortie de caisse' : isDebtRepayment ? 'Reçu de paiement' : 'Reçu d’entrée de caisse';
  printReportInWindow(printWindow, `${title} n° ${Number(movement.mouvement_id)}`, cashMovementReceiptMarkup(movement), companyDetails, 'portrait', true);
}
function syncSelectedCashPrintButton() {
  const journal = document.getElementById('cash-movement-rows')?.closest('.panel');
  const header = journal?.querySelector('.panel-header');
  if (!journal || !header) return;
  let toolbar = journal.querySelector('[data-cash-print-toolbar]');
  if (!toolbar) {
    toolbar = document.createElement('div');
    toolbar.className = 'cash-print-toolbar';
    toolbar.dataset.cashPrintToolbar = '';
    header.after(toolbar);
  }
  let button = journal.querySelector('[data-print-selected-cash]');
  if (!button) {
    button = document.createElement('button');
    button.type = 'button';
    button.dataset.printSelectedCash = '';
  }
  button.className = 'cash-action-button cash-action-in';
  if (button.parentElement !== toolbar) toolbar.append(button);
  const selectedCount = selectedCashMovementReceipts.size;
  button.hidden = selectedCount === 0;
  button.style.display = selectedCount ? 'inline-flex' : 'none';
  button.textContent = `Imprimer les pièces sélectionnées (${selectedCount})`;
  toolbar.hidden = selectedCount === 0;
}
async function printSelectedCashMovementReceipts() {
  const movementIds = [...selectedCashMovementReceipts];
  if (!movementIds.length) return;
  const printWindow = window.open('', '_blank');
  if (!printWindow) {
    showToast('Autorisez les fenêtres contextuelles pour imprimer les pièces sélectionnées.');
    return;
  }
  try {
    const movements = await Promise.all(movementIds.map(mouvement_id => fetchReportData('cash-movement-receipt', {mouvement_id})));
    const companyDetails = [movements[0].enterprise_name, movements[0].enterprise_email, movements[0].enterprise_phone, movements[0].enterprise_address, movements[0].rccm ? `RCCM : ${movements[0].rccm}` : '', movements[0].boite_postale ? `BP : ${movements[0].boite_postale}` : ''].filter(Boolean).map(escapeHtml).join(' · ');
    const pages = [];
    for (let index = 0; index < movements.length; index += 4) {
      pages.push(movements.slice(index, index + 4));
    }
    const content = pages.map((pageMovements, pageIndex) => {
      const singleReceipt = pageMovements.length === 1;
      const pageLabel = pages.length > 1 ? ` · page ${pageIndex + 1}/${pages.length}` : '';
      return `<div class="cash-receipt-sheet${singleReceipt ? ' cash-receipt-sheet--single' : ''}"><div class="cash-receipt-sheet-heading"><h2>Pièces de caisse (${movements.length})${pageLabel}</h2><p>${companyDetails || escapeHtml(sessionUser?.enterprise_name || 'ALBA-GEST')}</p></div><div class="cash-receipt-grid-viewport"><div class="cash-receipt-grid">${pageMovements.map(movement => cashMovementReceiptMarkup(movement, true)).join('')}</div></div></div>`;
    }).join('');
    printReportInWindow(printWindow, `Pièces de caisse (${movements.length})`, content, '', 'landscape');
    movementIds.forEach(id => selectedCashMovementReceipts.delete(id));
    document.querySelectorAll('[data-cash-print-select]').forEach(input => { input.checked = false; });
    syncSelectedCashPrintButton();
  } catch (error) {
    if (!printWindow.closed) printWindow.close();
    showToast(`Impression groupée impossible : ${error.message}`);
  }
}
function renderPurchaseRow(item, currencies = []) {
  const unit = item.unit_abbreviation || item.unit_name || '';
  const movementAmounts = Array.isArray(item.movement_amounts) ? item.movement_amounts : [{currency:item.monais || '', amount:Number(item.total_amount || 0)}];
  const amountsByCurrency = new Map(movementAmounts.map(({currency, amount}) => [String(currency || '').trim().toUpperCase(), Number(amount || 0)]));
  const isPerishableLot = Boolean(item.date_expiration);
  const isForecastPurchase = String(item.purchase_no || '').startsWith('PREV-') && item.movement_type === 'IN';
  const quantityOut = item.movement_type === 'OUT'
    ? `${Number(item.total_quantity || 0).toLocaleString('fr-FR')} ${unit}`.trim()
    : isPerishableLot ? `${Number(item.quantity_out || 0).toLocaleString('fr-FR')} ${unit}`.trim() : '—';
  const remaining = isPerishableLot ? `${Number(item.remaining_quantity || 0).toLocaleString('fr-FR')} ${unit}`.trim() : '—';
  const incoming = item.movement_type === 'IN' ? `${Number(item.total_quantity || 0).toLocaleString('fr-FR')} ${unit}`.trim() : '—';
  const reason = item.movement_type === 'OUT' ? (item.motif_sortie || 'Sortie stock') : (item.product_name || 'Approvisionnement');
  const canCancelValidated = item.status === 'RECEIVED' && item.validation_date && Date.now() - new Date(item.validation_date).getTime() < 172800000;
  const supplierLabel = item.movement_type === 'OUT' ? '' : (item.supplier_name || 'Fournisseur non défini');
  const pendingAction = isForecastPurchase
    ? hasAccess('creer_approvisionnements')
      ? `<button type="button" data-purchase-receive="${Number(item.achat_id)}" data-quantity="${Number(item.total_quantity || 0)}" data-unit-cost="${Number(item.unit_cost || 0)}" data-expiration="${escapeHtml(item.date_expiration || '')}" data-perishable="${item.is_perishable ? '1' : '0'}" data-fractional="${item.quantite_fractionnaire ? '1' : '0'}">Réceptionner</button>`
      : 'Réception en attente'
    : '<button type="button" data-purchase-validate="' + Number(item.achat_id) + '">Valider</button>';
  const statusLabel = isForecastPurchase && item.status === 'PENDING' ? 'Prévisionnel · en attente' : purchaseStatusLabel(item.status);
  return `<tr data-report-date="${escapeHtml(String(item.validation_date || '').slice(0, 10))}" data-purchase-movement="${escapeHtml(item.movement_type)}" data-purchase-status="${escapeHtml(item.status)}" data-purchase-quantity="${Number(item.total_quantity || 0)}" data-purchase-amounts="${escapeHtml(JSON.stringify(movementAmounts))}" data-purchase-unit="${escapeHtml(unit)}"><td>${escapeHtml(item.purchase_no)}</td><td>${escapeHtml(reason)}${supplierLabel ? `<small class="purchase-supplier-label">${escapeHtml(supplierLabel)}</small>` : ''}</td><td>${escapeHtml(item.validation_date ? dateLabel(item.validation_date) : '—')}</td><td>${Number(item.total_quantity || 0).toLocaleString('fr-FR')} ${escapeHtml(unit)}</td><td>${escapeHtml(quantityOut)}</td><td>${escapeHtml(incoming)}</td><td>${escapeHtml(remaining)}</td>${currencies.map(currency=>`<td>${amountsByCurrency.has(currency)?escapeHtml(moneyCurrencyLabel(amountsByCurrency.get(currency),currency)):'—'}</td>`).join('')}<td>${statusBadgeMarkup(item.status, statusLabel)}${item.status === 'PENDING' ? ` ${pendingAction}<button type="button" data-purchase-cancel="${Number(item.achat_id)}">Annuler</button>` : canCancelValidated ? ` <button type="button" data-purchase-cancel="${Number(item.achat_id)}">Annuler</button>` : ''}</td><td><button type="button" class="document-action-button purchase-voucher-button" title="Imprimer le bon" aria-label="Imprimer le bon" data-purchase-voucher="${Number(item.achat_id)}"><span>Bon</span></button></td></tr>`;
}
async function allPurchaseRows() {
  let result = await fetchReportPage('procurement-list', 1, {}, 100);
  const purchases = [...result.rows];
  const currencies = result.summary.map(row=>String(row.currency||'').trim().toUpperCase()).filter(Boolean);
  for(let page=2;page<=result.pagination.pages;page++){
    result=await fetchReportPage('procurement-list',page,{},100);
    purchases.push(...result.rows);
  }
  return purchases.length ? purchases.map(item=>renderPurchaseRow(item,currencies)).join('') : `<tr><td colspan="${9+currencies.length}">Aucun approvisionnement enregistré.</td></tr>`;
}
async function loadPurchaseRows(page = 1) {
  const body = document.getElementById('purchase-rows'); if (!body) return;
  try {
    const pageResult = await fetchReportPage('procurement-list', page);
    const purchases = pageResult.rows;
    const currencies = pageResult.summary.map(row=>String(row.currency||'').trim().toUpperCase()).filter(Boolean);
    const header = body.closest('table')?.tHead?.rows[0];
    if (header) header.innerHTML = `<th>Référence</th><th>Produit / fournisseur</th><th>Date</th><th>Quantité attendue</th><th>Quantité sortie</th><th>Quantité entrée</th><th>Solde du lot</th>${currencies.map(currency=>`<th>Montant ${escapeHtml(currency)}</th>`).join('')}<th>Statut</th><th>Bon</th>`;
    const emptyColumns = 9 + currencies.length;
    body.innerHTML = purchases.length ? purchases.map(item=>renderPurchaseRow(item,currencies)).join('') : `<tr><td colspan="${emptyColumns}">Aucun approvisionnement enregistré.</td></tr>`;
    filterCurrentReport();
    showPagination(body, 'purchases', pageResult.pagination, loadPurchaseRows, allPurchaseRows);
  } catch (error) { showLoadError('purchase-rows', error, 10); }
}
function openForecastPurchaseReceipt(button) {
  const quantity = Number(button.dataset.quantity || 0);
  const unitCost = Number(button.dataset.unitCost || 0);
  const isPerishable = button.dataset.perishable === '1';
  const isFractional = button.dataset.fractional === '1';
  const modal = document.createElement('div');
  modal.className = 'entity-modal';
  modal.innerHTML = `<section class="entity-dialog"><h2>Réceptionner l’approvisionnement</h2><p>Vérifiez les quantités reçues et le coût réel. Le stock ne sera mis à jour qu’après confirmation.</p><form class="entity-form"><label>Quantité reçue<input name="quantity_received" type="number" min="0.001" step="any" value="${quantity}" required></label><label>Coût d’entrée unitaire<input name="unit_cost" type="number" min="0.01" step="0.01" value="${unitCost}" required></label><label class="full">Date d’expiration ${isPerishable ? '<span aria-hidden="true">*</span>' : '<span>(facultative)</span>'}<input name="date_expiration" type="date" ${isPerishable ? 'required' : ''} value="${escapeHtml(button.dataset.expiration || '')}"></label><p class="panel-subtitle full">${isPerishable ? 'La date d’expiration est obligatoire pour ce produit périssable.' : 'Renseignez une date uniquement si le lot porte une date d’expiration.'}</p><div class="entity-modal-actions full"><button type="button" class="modal-cancel">Annuler</button><button type="submit" class="modal-submit">Enregistrer la réception</button></div></form></section>`;
  document.body.appendChild(modal);
  modal.querySelector('.modal-cancel').addEventListener('click', () => modal.remove());
  modal.addEventListener('click', event => { if (event.target === modal) modal.remove(); });
  modal.querySelector('form').addEventListener('submit', async event => {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const quantityReceived = Number(formData.get('quantity_received'));
    const receivedUnitCost = Number(formData.get('unit_cost'));
    const expirationDate = String(formData.get('date_expiration') || '').trim() || null;
    if (!isFractional && Number.isFinite(quantityReceived) && !Number.isInteger(quantityReceived)) {
      showToast('Ce produit est suivi individuellement. Saisissez un nombre entier, sans virgule (ex. 1, 2 ou 3).');
      return;
    }
    if (!Number.isFinite(quantityReceived) || quantityReceived < (isFractional ? 0.001 : 1) || (!isFractional && !Number.isInteger(quantityReceived)) || !Number.isFinite(receivedUnitCost) || receivedUnitCost <= 0) {
      showToast('Saisissez une quantité reçue et un coût unitaire supérieurs à zéro.');
      return;
    }
    if (isPerishable && !expirationDate) {
      showToast('La date d’expiration est obligatoire pour ce produit périssable.');
      return;
    }
    const submitButton = form.querySelector('[type="submit"]');
    submitButton.disabled = true;
    try {
      const response = await fetch('../backend/public/auth.php?action=update-purchase-status', {
        method: 'PATCH',
        headers: {'Content-Type': 'application/json'},
        credentials: 'include',
        body: JSON.stringify({
          achat_id: Number(button.dataset.purchaseReceive),
          status: 'RECEIVED',
          quantity_received: quantityReceived,
          unit_cost: receivedUnitCost,
          date_expiration: expirationDate
        })
      });
      const result = await readJson(response);
      if (!response.ok || !result.success) throw new Error(result.message || 'Réception impossible.');
      modal.remove();
      showToast('Approvisionnement réceptionné et stock mis à jour.');
      await Promise.all([loadPurchaseRows(), loadStock()]);
    } catch (error) {
      showToast(error.message);
      submitButton.disabled = false;
    }
  });
}
function renderSupplierRow(supplier) {
  const branchScoped = Boolean(sessionUser?.succursale_id && !sessionUser?.is_company_admin);
  const canManageThisSupplier = !branchScoped || Number(supplier.succursale_id) === Number(sessionUser.succursale_id);
  const actions = canManageThisSupplier && (hasAccess('modifier_fournisseurs') || hasAccess('supprimer_fournisseurs')) ? `${hasAccess('modifier_fournisseurs') ? `<button class="text-button" data-supplier-edit="${Number(supplier.fournisseur_id)}">Modifier</button>` : ''} ${hasAccess('supprimer_fournisseurs') ? `<button class="text-button" data-supplier-delete="${Number(supplier.fournisseur_id)}">Supprimer</button>` : ''}` : '—';
  return `<tr><td>${escapeHtml(supplier.name)}</td><td>${escapeHtml(supplier.contact_name || '—')}</td><td>${escapeHtml(supplier.email || '—')}</td><td>${escapeHtml(supplier.phone || '—')} ${whatsAppContactMarkup(supplier.phone, `Contacter ${supplier.name} sur WhatsApp`)}</td><td>${actions}</td></tr>`;
}
async function loadSupplierRows(page = 1) {
  const body = document.getElementById('supplier-rows'); if (!body) return;
  try {
    const result = await apiGetPage('fournisseurs', page);
    const suppliers = result.rows;
    body.innerHTML = suppliers.length ? suppliers.map(renderSupplierRow).join('') : '<tr><td colspan="5">Aucun fournisseur enregistré.</td></tr>';
    showPagination(body, 'suppliers', result.pagination, loadSupplierRows, async () => {
      const allSuppliers = await apiGet('fournisseurs');
      return allSuppliers.length ? allSuppliers.map(renderSupplierRow).join('') : '<tr><td colspan="5">Aucun fournisseur enregistré.</td></tr>';
    });
  } catch (error) { showLoadError('supplier-rows', error, 5); }
}
async function loadDashboardData() {
  const lowRows = document.getElementById('dash-low-stock'); if (!lowRows) return;
  const canViewStock = hasAccess('voir_stock');
  const canViewSales = hasAccess('voir_ventes');
  container.querySelectorAll('[data-dash-stock-metric]').forEach(card => { card.hidden = !canViewStock; });
  const salesMetric = container.querySelector('[data-dash-sales-metric]');
  if (salesMetric) salesMetric.hidden = !canViewSales;
  if (!canViewSales) {
    container.querySelector('.dashboard-chart-panel')?.remove();
    container.querySelector('.dashboard-recent-panel')?.remove();
  } else {
    loadSalesTopProducts();
  }
  const [stocksResult, salesResult] = await Promise.allSettled([
    canViewStock ? fetchStockSummary() : Promise.resolve(null),
    canViewSales ? fetchReportPage('sales-list', 1) : Promise.resolve(null),
  ]);
  if (!canViewStock) {
    lowRows.closest('.panel')?.remove();
  } else if (stocksResult.status === 'fulfilled' && stocksResult.value) {
    const summary = stocksResult.value;
    document.getElementById('dash-products').textContent = Number(summary.products_count).toLocaleString('fr-FR');
    setQuantitySummary(document.getElementById('dash-quantity'), summary.branches.map(row => ({unit_abbreviation:row.unit_abbreviation, unit_name:row.unit_name, quantity:row.quantity})));
    const alertCount = Number(summary.low_stock_count);
    const alertMetric = document.getElementById('dash-alerts');
    alertMetric.textContent = alertCount.toLocaleString('fr-FR');
    alertMetric.classList.toggle('has-alerts', alertCount > 0);
    lowRows.innerHTML = summary.low_stock_rows.length ? summary.low_stock_rows.map(item => { const unit = item.unit_abbreviation || item.unit_name || ''; return `<tr class="status-danger-row"><td>${escapeHtml(item.name)}</td><td>${escapeHtml(item.branch_name || '—')}</td><td>${statusBadgeMarkup('LOW_STOCK', `${Number(item.quantity).toLocaleString('fr-FR')} ${unit}`)}</td><td>${Number(item.min_stock_level).toLocaleString('fr-FR')} ${escapeHtml(unit)}</td></tr>`; }).join('') : '<tr><td colspan="4">Aucun produit sous son seuil minimum.</td></tr>';
  } else if (stocksResult.status === 'rejected') {
    document.getElementById('dash-products').textContent = '—'; document.getElementById('dash-quantity').textContent = '—'; document.getElementById('dash-alerts').textContent = '—';
    showLoadError('dash-low-stock', stocksResult.reason, 4);
  }
  if (canViewSales) {
    if (salesResult.status === 'fulfilled') {
      document.getElementById('dash-sales').textContent = Number(salesResult.value.pagination.total).toLocaleString('fr-FR');
      const recentRows = document.getElementById('dash-recent-sales');
      if (recentRows) {
        const sales = salesResult.value.rows.slice(0, 5);
        recentRows.innerHTML = sales.length ? sales.map(sale => `<tr><td>${escapeHtml(sale.invoice_no)}</td><td>${escapeHtml(sale.client_name || 'Client comptoir')}</td><td>${escapeHtml(dateLabel(sale.sale_date))}</td><td>${escapeHtml(saleCurrencyAmounts(sale, 'total_amount'))}</td><td>${statusBadgeMarkup(sale.status, saleStatusLabel(sale.status))}</td></tr>`).join('') : '<tr><td colspan="5">Aucune vente enregistrée.</td></tr>';
      }
    } else {
      document.getElementById('dash-sales').textContent = '—';
      showLoadError('dash-recent-sales', salesResult.reason, 5);
    }
  }
}
async function loadAccountingData() {
  if (!document.getElementById('accounting-report-type')) return;
  setAccountingDateDefaults();
  await populateAccountingCurrencies();
  await loadAccountingAccounts();
  await Promise.all([loadAccountingEntryRows(), loadAccountingDrafts()]);
}
function renderAccountingDraftPanel(container) {
  const entriesSection = container.querySelector('#accounting-entry-rows')?.closest('.panel');
  if (!entriesSection) return;
  const panel = document.createElement('section');
  panel.className = 'panel';
  panel.innerHTML = `<div class="panel-header"><div><h2>Brouillons comptables</h2><p class="panel-subtitle">Enregistrez vos saisies, reprenez-les plus tard et validez-les lorsqu’elles sont prêtes.</p></div></div><div style="overflow:auto"><table class="data-table"><thead><tr><th>Date</th><th>Journal</th><th>Référence</th><th>Libellé</th><th>Lignes</th><th>Total débit</th><th>Total crédit</th><th>Actions</th></tr></thead><tbody id="accounting-draft-rows"><tr><td colspan="8">Chargement…</td></tr></tbody></table></div>`;
  entriesSection.before(panel);
}
let accountingCancellationCount = 0;
let cashCancellationCount = 0;
function updateRequestsBadge() {
  const badge = document.querySelector('.nav-item[data-view="requests"] .nav-badge');
  const total = accountingCancellationCount + cashCancellationCount;
  if (badge) {
    badge.textContent = String(total);
    badge.hidden = total === 0;
  }
}
async function loadEntryCancellationRequests() {
  const rows = document.getElementById('accounting-cancellation-rows');
  if (!rows || !canManageRequestsInModule('comptabilite')) return;
  try {
    const requests = await fetchReportData('accounting-cancellation-requests');
    accountingCancellationCount = requests.length;
    updateRequestsBadge();
    rows.innerHTML = requests.length ? requests.map(request => `<tr><td>${escapeHtml(dateLabel(request.created_at))}</td><td>${escapeHtml(request.reference)} · ${escapeHtml(request.libelle)}</td><td>${escapeHtml(request.demandeur || 'Compte supprimé')}</td><td>${escapeHtml(request.motif)}</td><td><div class="user-action-group"><button type="button" class="icon-action-button icon-action-success" title="Approuver l’annulation" aria-label="Approuver l’annulation de ${escapeHtml(request.reference)}" data-entry-cancellation-decision="APPROUVER" data-cancellation-request-id="${Number(request.demande_id)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4L19 6"/></svg></button><button type="button" class="icon-action-button icon-action-danger" title="Refuser la demande" aria-label="Refuser la demande pour ${escapeHtml(request.reference)}" data-entry-cancellation-decision="REFUSER" data-cancellation-request-id="${Number(request.demande_id)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button></div></td></tr>`).join('') : '<tr><td colspan="5">Aucune demande d’annulation en attente.</td></tr>';
  } catch (error) {
    rows.innerHTML = `<tr><td colspan="5">${escapeHtml(error.message)}</td></tr>`;
  }
}
async function loadCashMovementCancellationRequests() {
  const rows = document.getElementById('cash-cancellation-rows');
  if (!rows || !canManageRequestsInModule('caisse')) return;
  try {
    const requests = await fetchReportData('cash-cancellation-requests');
    cashCancellationCount = requests.length;
    updateRequestsBadge();
    rows.innerHTML = requests.length ? requests.map(request => `<tr><td>${escapeHtml(dateLabel(request.created_at))}</td><td>${escapeHtml(request.cash_name)} · ${escapeHtml(request.currency)}</td><td>${escapeHtml(request.type === 'ENTREE' ? 'Entrée' : 'Sortie')} · ${moneyCurrencyLabel(request.amount, request.currency)}<br><small>${escapeHtml(request.reason || '—')}</small></td><td>${escapeHtml(request.demandeur || 'Compte supprimé')}</td><td>${escapeHtml(request.motif)}</td><td><div class="user-action-group"><button type="button" class="icon-action-button icon-action-success" title="Approuver l’annulation" aria-label="Approuver l’annulation de l’opération ${Number(request.mouvement_id)}" data-cash-cancellation-decision="APPROUVER" data-cancellation-request-id="${Number(request.demande_id)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4L19 6"/></svg></button><button type="button" class="icon-action-button icon-action-danger" title="Refuser la demande" aria-label="Refuser la demande ${Number(request.demande_id)}" data-cash-cancellation-decision="REFUSER" data-cancellation-request-id="${Number(request.demande_id)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 6 12 12M18 6 6 18"/></svg></button></div></td></tr>`).join('') : '<tr><td colspan="6">Aucune demande d’annulation de caisse en attente.</td></tr>';
  } catch (error) {
    rows.innerHTML = `<tr><td colspan="6">${escapeHtml(error.message)}</td></tr>`;
  }
}
function openEntryCancellationRequest(entryId) {
  const modal = document.createElement('div');
  modal.className = 'entity-modal';
  modal.innerHTML = `<section class="entity-dialog"><h2>Demander l’annulation</h2><p>La demande sera transmise à l’administrateur de l’entreprise. L’écriture restera active jusqu’à sa décision.</p><form class="entity-form"><label class="full">Motif de l’annulation<textarea name="motif" maxlength="500" required></textarea></label><div class="entity-modal-actions full"><button type="button" class="modal-cancel">Annuler</button><button class="modal-submit">Envoyer la demande</button></div></form></section>`;
  document.body.appendChild(modal);
  const form = modal.querySelector('form');
  modal.querySelector('.modal-cancel').addEventListener('click', () => modal.remove());
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const submitButton = form.querySelector('.modal-submit');
    submitButton.disabled = true;
    try {
      const response = await fetch('../backend/public/report-data.php?action=accounting-cancellation-request', {method: 'POST', headers: {'Content-Type': 'application/json'}, credentials: 'include', body: JSON.stringify({ecriture_id: entryId, motif: form.elements.namedItem('motif').value.trim()})});
      const result = await readJson(response);
      if (!response.ok || !result.success) throw new Error(result.message || 'Envoi de la demande impossible.');
      modal.remove();
      await loadAccountingEntryRows();
      if (sessionUser?.is_company_admin || sessionUser?.is_branch_admin) await loadEntryCancellationRequests();
      showToast('Demande d’annulation envoyée à l’administrateur.');
    } catch (error) {
      showToast(error.message);
    } finally {
      if (submitButton.isConnected) submitButton.disabled = false;
    }
  });
}
function openCashMovementCancellationRequest(movementId) {
  const modal = document.createElement('div');
  modal.className = 'entity-modal';
  modal.innerHTML = `<section class="entity-dialog"><h2>Demander l’annulation de l’opération</h2><p>La demande sera transmise à l’administrateur de l’entreprise. Le solde ne changera qu’après son approbation.</p><form class="entity-form"><label class="full">Motif de l’annulation<textarea name="motif" maxlength="500" required></textarea></label><div class="entity-modal-actions full"><button type="button" class="modal-cancel">Annuler</button><button class="modal-submit">Envoyer la demande</button></div></form></section>`;
  document.body.appendChild(modal);
  const form = modal.querySelector('form');
  modal.querySelector('.modal-cancel').addEventListener('click', () => modal.remove());
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const submitButton = form.querySelector('.modal-submit');
    submitButton.disabled = true;
    try {
      const response = await fetch('../backend/public/report-data.php?action=cash-cancellation-request', {method: 'POST', headers: {'Content-Type': 'application/json'}, credentials: 'include', body: JSON.stringify({mouvement_id: movementId, motif: form.elements.namedItem('motif').value.trim()})});
      const result = await readJson(response);
      if (!response.ok || !result.success) throw new Error(result.message || 'Envoi de la demande impossible.');
      modal.remove();
      await loadCashRows();
      if (sessionUser?.is_company_admin || sessionUser?.is_branch_admin) await loadCashMovementCancellationRequests();
      showToast('Demande d’annulation envoyée à l’administrateur.');
    } catch (error) {
      showToast(error.message);
    } finally {
      if (submitButton.isConnected) submitButton.disabled = false;
    }
  });
}
function setAccountingDateDefaults() {
  const fromInput = document.getElementById('accounting-from');
  const toInput = document.getElementById('accounting-to');
  if (!fromInput || !toInput) return;
  if (!fromInput.value) {
    const fromDate = new Date();
    fromDate.setDate(fromDate.getDate() - 30);
    fromInput.value = localDateInputValue(fromDate);
  }
  if (!toInput.value) {
    const toDate = new Date();
    toInput.value = localDateInputValue(toDate);
  }
}
function localDateInputValue(date) {
  const localDate = new Date(date.getTime() - date.getTimezoneOffset() * 60000);
  return localDate.toISOString().slice(0, 10);
}
async function populateAccountingCurrencies() {
  const currencySelect = document.getElementById('accounting-currency');
  if (!currencySelect) return;
  try {
    const response = await fetch('../backend/public/auth.php?action=currencies', {credentials: 'include'});
    const result = await readJson(response);
    if (!response.ok || !result.success) throw new Error(result.message || 'Chargement des monnaies impossible.');
    const currencies = result.data || [];
    const currentValue = currencySelect.value || 'USD';
    currencySelect.innerHTML = '<option value="">Choisir une monnaie</option>' + currencies.map(currency => `<option value="${escapeHtml(currency.type_monais)}">${escapeHtml(currency.type_monais)}${currency.description ? ` — ${escapeHtml(currency.description)}` : ''}</option>`).join('');
    const exists = currencies.some(currency => String(currency.type_monais) === String(currentValue));
    currencySelect.value = exists ? currentValue : (currencies[0]?.type_monais || '');
  } catch (error) {
    currencySelect.innerHTML = '<option value="">Monnaie inaccessible</option>';
    showToast(error.message);
  }
}
let accountingAccountPage = 1;
function renderAccountingAccountRow(account) {
  return `<tr><td>${escapeHtml(account.code)}</td><td>${escapeHtml(account.intitule)}</td><td>${Number(account.classe)}</td><td>${escapeHtml(account.nature)}</td><td>${escapeHtml(account.parent_code ? `${account.parent_code} — ${account.parent_intitule}` : '—')}</td><td>${Number(account.is_active) ? 'Actif' : 'Inactif'}</td><td>${Number(account.is_system) ? 'Système' : hasAccess('modifier_comptabilite') ? `<div class="user-action-group"><button type="button" class="icon-action-button" title="Modifier le compte ${escapeHtml(account.code)}" aria-label="Modifier le compte ${escapeHtml(account.code)}" data-account-edit="${Number(account.compte_id)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6 4 4M4 20l4.5-1L19 8.5 15.5 5 5 15.5 4 20Z"/></svg></button><button type="button" class="icon-action-button icon-action-danger" title="Supprimer le compte ${escapeHtml(account.code)}" aria-label="Supprimer le compte ${escapeHtml(account.code)}" data-account-delete="${Number(account.compte_id)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16m-14 0 1 14h10l1-14M9 7V4h6v3m-5 4v6m4-6v6"/></svg></button></div>` : '—'}</td></tr>`;
}
function renderAccountingEntryRow(entry) {
  return `<tr><td>${escapeHtml(dateLabel(entry.date_ecriture))}</td><td>${escapeHtml(entry.journal_code)}</td><td>${escapeHtml(entry.reference)}</td><td>${escapeHtml(entry.libelle)}</td><td>${Number(entry.line_count)}</td><td>${moneyCurrencyLabel(entry.debit_total, entry.monnaie)}</td><td>${moneyCurrencyLabel(entry.credit_total, entry.monnaie)}</td><td>${entry.annulation_demande_id ? statusBadgeMarkup('PENDING') : `<button type="button" class="icon-action-button icon-action-danger" title="Demander l’annulation de l’écriture ${escapeHtml(entry.reference)}" aria-label="Demander l’annulation de l’écriture ${escapeHtml(entry.reference)}" data-entry-cancellation-request="${Number(entry.ecriture_id)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16m-14 0 1 14h10l1-14M9 7V4h6v3m-5 4v6m4-6v6"/></svg></button>`}</td></tr>`;
}
function renderAccountingDraftRow(draft) {
  return `<tr><td>${escapeHtml(dateLabel(draft.date_ecriture))}</td><td>${escapeHtml(draft.journal_code)}</td><td>${escapeHtml(draft.reference)}</td><td>${escapeHtml(draft.libelle)}</td><td>${Number(draft.line_count)}</td><td>${escapeHtml(moneyCurrencyLabel(draft.debit_total, draft.monnaie))}</td><td>${escapeHtml(moneyCurrencyLabel(draft.credit_total, draft.monnaie))}</td><td>${hasAccess('creer_comptabilite') ? `<div class="user-action-group"><button type="button" class="icon-action-button" title="Modifier le brouillon" aria-label="Modifier le brouillon" data-accounting-draft-edit="${Number(draft.ecriture_id)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6 4 4M4 20l4.5-1L19 8.5 15.5 5 5 15.5 4 20Z"/></svg></button><button type="button" class="icon-action-button icon-action-success" title="Valider le brouillon" aria-label="Valider le brouillon" data-accounting-draft-validate="${Number(draft.ecriture_id)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m5 12 4 4L19 6"/></svg></button><button type="button" class="icon-action-button icon-action-danger" title="Supprimer le brouillon" aria-label="Supprimer le brouillon" data-accounting-draft-delete="${Number(draft.ecriture_id)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16m-14 0 1 14h10l1-14M9 7V4h6v3m-5 4v6m4-6v6"/></svg></button></div>` : '—'}</td></tr>`;
}
async function loadAccountingAccounts(page = accountingAccountPage) {
  const accountSelect = document.getElementById('accounting-account');
  const accountRows = document.getElementById('accounting-account-rows');
  if (!accountSelect && !accountRows) return;
  try {
    const accounts = await fetchReportData('accounting-accounts');
    if (accountSelect) accountSelect.innerHTML = '<option value="">Sélectionner un compte</option>' + accounts.map(account => `<option value="${Number(account.compte_id)}">${escapeHtml(account.code)} — ${escapeHtml(account.intitule)}</option>`).join('');
    const totalPages = Math.max(1, Math.ceil(accounts.length / PAGE_SIZE));
    accountingAccountPage = Math.min(Math.max(1, page), totalPages);
    const visibleAccounts = accounts.slice((accountingAccountPage - 1) * PAGE_SIZE, accountingAccountPage * PAGE_SIZE);
    if (accountRows) {
      accountRows.innerHTML = visibleAccounts.length ? visibleAccounts.map(account => `<tr><td>${escapeHtml(account.code)}</td><td>${escapeHtml(account.intitule)}</td><td>${Number(account.classe)}</td><td>${escapeHtml(account.nature)}</td><td>${escapeHtml(account.parent_code ? `${account.parent_code} — ${account.parent_intitule}` : '—')}</td><td>${Number(account.is_active) ? 'Actif' : 'Inactif'}</td><td>${Number(account.is_system) ? 'Système' : hasAccess('modifier_comptabilite') ? `<div class="user-action-group"><button type="button" class="icon-action-button" title="Modifier le compte ${escapeHtml(account.code)}" aria-label="Modifier le compte ${escapeHtml(account.code)}" data-account-edit="${Number(account.compte_id)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6 4 4M4 20l4.5-1L19 8.5 15.5 5 5 15.5 4 20Z"/></svg></button><button type="button" class="icon-action-button icon-action-danger" title="Supprimer le compte ${escapeHtml(account.code)}" aria-label="Supprimer le compte ${escapeHtml(account.code)}" data-account-delete="${Number(account.compte_id)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 7h16m-14 0 1 14h10l1-14M9 7V4h6v3m-5 4v6m4-6v6"/></svg></button></div>` : '—'}</td></tr>`).join('') : '<tr><td colspan="7">Aucun compte comptable. Créez d’abord les comptes nécessaires aux écritures.</td></tr>';
      showPagination(accountRows, 'accounting-accounts', {page: accountingAccountPage, per_page: PAGE_SIZE, total: accounts.length, pages: totalPages}, loadAccountingAccounts, async () => {
        const allAccounts = await fetchReportData('accounting-accounts');
        return allAccounts.length ? allAccounts.map(renderAccountingAccountRow).join('') : '<tr><td colspan="7">Aucun compte comptable. Créez d’abord les comptes nécessaires aux écritures.</td></tr>';
      });
    }
    const reportType = document.getElementById('accounting-report-type')?.value;
    const showAccountFilter = reportType === 'grand-livre';
    const filterWrapper = document.getElementById('accounting-account-filter');
    if (filterWrapper) filterWrapper.hidden = !showAccountFilter;
    if (accountSelect) accountSelect.disabled = !showAccountFilter;
  } catch (error) {
    if (accountSelect) {
      accountSelect.innerHTML = '<option value="">Compte inaccessible</option>';
      accountSelect.disabled = true;
    }
    if (accountRows) accountRows.innerHTML = `<tr><td colspan="7">${escapeHtml(error.message)}</td></tr>`;
    showToast(error.message);
  }
}
async function loadAccountingEntryRows(page = 1) {
  const rowsTarget = document.getElementById('accounting-entry-rows');
  if (!rowsTarget) return;
  const from = document.getElementById('accounting-from')?.value;
  const to = document.getElementById('accounting-to')?.value;
  const currency = document.getElementById('accounting-currency')?.value;
  if (!from || !to || !currency) {
    rowsTarget.innerHTML = '<tr><td colspan="8">Choisissez une période et une monnaie pour afficher le journal.</td></tr>';
    return;
  }
  try {
    const result = await fetchReportPage('accounting-entries', page, {date_debut: from, date_fin: to, monnaie: currency});
    const entries = result.rows;
    rowsTarget.innerHTML = entries.length ? entries.map(renderAccountingEntryRow).join('') : '<tr><td colspan="8">Aucune écriture validée pour cette période et cette monnaie.</td></tr>';
    showPagination(rowsTarget, 'accounting-entries', result.pagination, loadAccountingEntryRows, async () => {
      const allEntries = await fetchReportData('accounting-entries', {date_debut:from, date_fin:to, monnaie:currency});
      return allEntries.length ? allEntries.map(renderAccountingEntryRow).join('') : '<tr><td colspan="8">Aucune écriture validée pour cette période et cette monnaie.</td></tr>';
    });
  } catch (error) {
    rowsTarget.innerHTML = `<tr><td colspan="8">${escapeHtml(error.message)}</td></tr>`;
  }
}
async function loadAccountingDrafts(page = 1) {
  const target = document.getElementById('accounting-draft-rows');
  if (!target) return;
  try {
    const result = await fetchReportPage('accounting-drafts', page);
    const drafts = result.rows;
    target.innerHTML = drafts.length ? drafts.map(renderAccountingDraftRow).join('') : '<tr><td colspan="8">Aucun brouillon comptable enregistré.</td></tr>';
    showPagination(target, 'accounting-drafts', result.pagination, loadAccountingDrafts, async () => {
      const allDrafts = await fetchReportData('accounting-drafts');
      return allDrafts.length ? allDrafts.map(renderAccountingDraftRow).join('') : '<tr><td colspan="8">Aucun brouillon comptable enregistré.</td></tr>';
    });
  } catch (error) {
    target.innerHTML = `<tr><td colspan="8">${escapeHtml(error.message)}</td></tr>`;
  }
}
function toggleAccountingAccountFilter() {
  const reportType = document.getElementById('accounting-report-type')?.value || 'bilan';
  const filterWrapper = document.getElementById('accounting-account-filter');
  const accountSelect = document.getElementById('accounting-account');
  const shouldShow = reportType === 'grand-livre';
  if (filterWrapper) filterWrapper.hidden = !shouldShow;
  if (accountSelect) accountSelect.disabled = !shouldShow;
}
function renderAccountingReportTable(report) {
  const output = document.getElementById('accounting-report-result');
  if (!output) return;
  const rows = report?.type === 'resultat'
    ? [...(report.charges || []).map(row => ({...row, section: 'Charges'})), ...(report.produits || []).map(row => ({...row, section: 'Produits'}))]
    : (report?.rows || []);
  const totals = report?.totals || report?.summary || {debit: 0, credit: 0};
  let summaryHtml = '';
  if (report?.type === 'resultat') {
    summaryHtml = `<div class="report-summary-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:12px;margin:12px 0 18px;">
      <div class="stat-card"><span class="stat-label">Total charges</span><div class="stat-value">${moneyCurrencyLabel(report.total_charges, report.monnaie)}</div></div>
      <div class="stat-card"><span class="stat-label">Total produits</span><div class="stat-value">${moneyCurrencyLabel(report.total_produits, report.monnaie)}</div></div>
      <div class="stat-card"><span class="stat-label">Résultat net</span><div class="stat-value">${moneyCurrencyLabel(report.resultat_net, report.monnaie)}</div></div>
    </div>`;
  } else if (report?.type === 'flux-tresorerie') {
    summaryHtml = `<div class="report-summary-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:12px;margin:12px 0 18px;">
      <div class="stat-card"><span class="stat-label">Total entrées</span><div class="stat-value">${moneyCurrencyLabel(report.total_entrees, report.monnaie)}</div></div>
      <div class="stat-card"><span class="stat-label">Total sorties</span><div class="stat-value">${moneyCurrencyLabel(report.total_sorties, report.monnaie)}</div></div>
      <div class="stat-card"><span class="stat-label">Variation nette</span><div class="stat-value">${moneyCurrencyLabel(report.variation_nette, report.monnaie)}</div></div>
    </div>`;
  } else if (totals && totals.debit !== undefined && totals.credit !== undefined) {
    summaryHtml = `<div class="report-summary-grid" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(180px,1fr));gap:12px;margin:12px 0 18px;">
      <div class="stat-card"><span class="stat-label">Débit</span><div class="stat-value">${moneyCurrencyLabel(totals.debit, report?.monnaie || '')}</div></div>
      <div class="stat-card"><span class="stat-label">Crédit</span><div class="stat-value">${moneyCurrencyLabel(totals.credit, report?.monnaie || '')}</div></div>
    </div>`;
  }
  const balanceCheck = report?.balance_check;
  const balanceHtml = balanceCheck ? `<p class="status ${balanceCheck.balanced ? 'success' : 'warning'}" role="status"><strong>${balanceCheck.balanced ? 'Équilibre respecté' : 'Équilibre non respecté'}</strong> · Débit : ${escapeHtml(moneyCurrencyLabel(balanceCheck.debit, report?.monnaie || ''))} · Crédit : ${escapeHtml(moneyCurrencyLabel(balanceCheck.credit, report?.monnaie || ''))} · Écart : ${escapeHtml(moneyCurrencyLabel(Math.abs(Number(balanceCheck.difference)), report?.monnaie || ''))}</p>` : '';
  if (!rows.length) {
    output.innerHTML = `${balanceHtml}${summaryHtml}<p class="empty-note">Aucune donnée pour cet état.</p>`;
    return;
  }
  const allowedKeys = new Set(['section', 'code', 'compte_code', 'compte_id', 'journal_code', 'reference', 'libelle', 'ecriture_libelle', 'date_ecriture', 'monnaie', 'intitule', 'compte_intitule', 'classe', 'nature', 'debit', 'credit', 'solde_cumulatif', 'ouverture_debit', 'ouverture_credit', 'debit_periode', 'credit_periode', 'solde_debit', 'solde_credit', 'total_charges', 'total_produits', 'resultat_net', 'total_entrees', 'total_sorties', 'variation_nette']);
  const labels = Object.keys(rows[0]).filter(key => !['compte_id', 'ligne_id', 'ecriture_id', 'user_id', 'entreprise_id', 'parent_id', 'is_active', 'is_system'].includes(key) && (allowedKeys.has(key) || !key.startsWith('_')));
  const tableHeaders = labels.length ? labels : ['Libellé', 'Débit', 'Crédit'];
  const headerMarkup = tableHeaders.map(key => `<th>${escapeHtml(labelForAccountingKey(key))}</th>`).join('');
  const rowMarkup = rows.map(row => {
    const values = labels.length ? labels.map(key => `<td>${escapeHtml(valueForAccountingCell(row[key]))}</td>`).join('') : `<td>${escapeHtml(Object.values(row).map(value => String(value ?? '')).join(' — '))}</td>`;
    return `<tr>${values}</tr>`;
  }).join('');
  output.innerHTML = `${balanceHtml}${summaryHtml}<div style="overflow:auto"><table class="data-table"><thead><tr>${headerMarkup}</tr></thead><tbody>${rowMarkup || '<tr><td colspan="' + tableHeaders.length + '">Aucune ligne pour cet état.</td></tr>'}</tbody></table></div>`;
}
function labelForAccountingKey(key) {
  const labels = {
    code: 'Code',
    compte_code: 'Compte',
    intitule: 'Intitulé',
    compte_intitule: 'Compte',
    journal_code: 'Journal',
    reference: 'Référence',
    libelle: 'Libellé',
    ecriture_libelle: 'Libellé',
    date_ecriture: 'Date',
    monnaie: 'Monnaie',
    classe: 'Classe',
    nature: 'Nature',
    section: 'Type',
    debit: 'Débit',
    credit: 'Crédit',
    solde_cumulatif: 'Solde cumulé',
    ouverture_debit: 'Ouverture débit',
    ouverture_credit: 'Ouverture crédit',
    debit_periode: 'Débit période',
    credit_periode: 'Crédit période',
    solde_debit: 'Solde débit',
    solde_credit: 'Solde crédit',
    total_charges: 'Total charges',
    total_produits: 'Total produits',
    resultat_net: 'Résultat net',
    total_entrees: 'Total entrées',
    total_sorties: 'Total sorties',
    variation_nette: 'Variation nette'
  };
  return labels[key] || key.replace(/_/g, ' ').replace(/\b\w/g, char => char.toUpperCase());
}
function valueForAccountingCell(value) {
  if (value === null || value === undefined || value === '') return '—';
  if (typeof value === 'number') return Number(value).toLocaleString('fr-FR', {minimumFractionDigits: 2, maximumFractionDigits: 2});
  if (typeof value === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(value.trim())) return dateLabel(value);
  return String(value);
}
async function loadAccountingReport() {
  const printButton = document.querySelector('[data-account-report-print]');
  if (printButton) printButton.disabled = true;
  const reportType = document.getElementById('accounting-report-type')?.value || 'bilan';
  const from = document.getElementById('accounting-from')?.value;
  const to = document.getElementById('accounting-to')?.value;
  const currency = document.getElementById('accounting-currency')?.value;
  const accountId = document.getElementById('accounting-account')?.value;
  if (!from || !to || !currency) {
    showToast('Sélectionnez une période et une monnaie pour générer l’état.');
    return;
  }
  if (reportType === 'grand-livre' && !accountId) {
    showToast('Sélectionnez un compte pour générer le grand livre.');
    return;
  }
  try {
    const params = {type: reportType, date_debut: from, date_fin: to, monnaie: currency};
    if (reportType === 'grand-livre' && accountId) params.compte_id = accountId;
    const report = await fetchReportData('accounting-report', params);
    const title = document.getElementById('accounting-report-title');
    const meta = document.getElementById('accounting-report-meta');
    if (title) title.textContent = report?.type ? {journal:'Journal', 'grand-livre':'Grand livre', balance:'Balance générale', bilan:'Bilan', resultat:'Compte de résultat', 'flux-tresorerie':'Tableau de flux de trésorerie', annexes:'États annexes'}[report.type] || 'État financier' : 'État financier';
    if (meta) meta.textContent = `${dateLabel(from)} au ${dateLabel(to)} · ${currency}`;
    renderAccountingReportTable(report);
    if (printButton) printButton.disabled = false;
  } catch (error) {
    const output = document.getElementById('accounting-report-result');
    if (output) output.innerHTML = `<p class="empty-note">${escapeHtml(error.message)}</p>`;
    if (printButton) printButton.disabled = true;
    showToast(error.message);
  }
}
async function openAccountingAccountForm(accountId = null) {
  try {
    const accounts = await fetchReportData('accounting-accounts');
    const editingAccount = accountId === null ? null : accounts.find(account => Number(account.compte_id) === accountId);
    if (accountId !== null && (!editingAccount || Number(editingAccount.is_system))) throw new Error('Ce compte ne peut pas être modifié.');
    const modal = document.createElement('div');
    modal.className = 'entity-modal';
    const classOptions = '<option value="1">1 — Ressources durables</option><option value="2">2 — Immobilisations</option><option value="3">3 — Stocks</option><option value="4">4 — Tiers</option><option value="5">5 — Trésorerie</option><option value="6">6 — Charges</option><option value="7">7 — Produits</option><option value="8">8 — Autres charges et produits</option><option value="9">9 — Comptabilité analytique</option>';
    const accountFields = editingAccount
      ? `<label>Code<input value="${escapeHtml(editingAccount.code)}" disabled></label><label>Classe<input value="${Number(editingAccount.classe)}" disabled></label>`
      : `<label>Code<input name="code" maxlength="20" required placeholder="Ex. 101100"></label><label>Classe<select name="classe" required>${classOptions}</select></label><label>Compte parent<select name="parent_id"><option value="">Aucun parent</option>${accounts.map(account => `<option value="${Number(account.compte_id)}">${escapeHtml(account.code)} — ${escapeHtml(account.intitule)}</option>`).join('')}</select></label>`;
    modal.innerHTML = `<section class="entity-dialog"><h2>${editingAccount ? 'Modifier un compte comptable' : 'Créer un compte comptable'}</h2><form class="entity-form">${accountFields}<label>Intitulé<input name="intitule" maxlength="160" required value="${escapeHtml(editingAccount?.intitule || '')}"></label><label>Nature<select name="nature" required><option value="DEBIT"${editingAccount?.nature === 'DEBIT' ? ' selected' : ''}>Débit</option><option value="CREDIT"${editingAccount?.nature === 'CREDIT' ? ' selected' : ''}>Crédit</option></select></label>${editingAccount ? `<label>Statut<select name="is_active"><option value="1"${Number(editingAccount.is_active) ? ' selected' : ''}>Actif</option><option value="0"${!Number(editingAccount.is_active) ? ' selected' : ''}>Inactif</option></select></label>` : ''}<div class="entity-modal-actions full"><button type="button" class="modal-cancel">Annuler</button><button class="modal-submit">Enregistrer</button></div></form></section>`;
    document.body.appendChild(modal);
    const form = modal.querySelector('form');
    modal.querySelector('.modal-cancel').addEventListener('click', () => modal.remove());
    form.addEventListener('submit', async event => {
      event.preventDefault();
      const submitButton = form.querySelector('.modal-submit');
      submitButton.disabled = true;
      try {
        const payload = Object.fromEntries(new FormData(form));
        const endpoint = editingAccount
          ? `../backend/public/report-data.php?action=accounting-account&compte_id=${Number(editingAccount.compte_id)}`
          : '../backend/public/report-data.php?action=accounting-accounts';
        const method = editingAccount ? 'PATCH' : 'POST';
        if (editingAccount) payload.is_active = form.elements.namedItem('is_active').checked ? 1 : 0;
        else {
          payload.classe = Number(payload.classe);
          payload.parent_id = payload.parent_id ? Number(payload.parent_id) : null;
        }
        const response = await fetch(endpoint, {method, headers: {'Content-Type': 'application/json'}, credentials: 'include', body: JSON.stringify(payload)});
        const result = await readJson(response);
        if (!response.ok || !result.success) throw new Error(result.message || 'Création du compte impossible.');
        modal.remove();
        await loadAccountingAccounts();
        showToast(editingAccount ? 'Compte comptable modifié.' : 'Compte comptable créé.');
      } catch (error) {
        showToast(error.message);
      } finally {
        if (submitButton.isConnected) submitButton.disabled = false;
      }
    });
  } catch (error) {
    showToast(error.message);
  }
}
function accountingEntryPayload(form) {
  const formData = new FormData(form);
  const lines = [];
  for (const [name, value] of formData.entries()) {
    const match = name.match(/^line_(compte|label|debit|credit)_(\d+)$/);
    if (!match) continue;
    const [, field, index] = match;
    if (!lines[Number(index)]) lines[Number(index)] = {};
    lines[Number(index)][field] = value;
  }
  const prepared = lines.filter(line => line && (
    String(line.label || '').trim() !== '' ||
    (line.debit !== undefined && Number(line.debit) !== 0) ||
    (line.credit !== undefined && Number(line.credit) !== 0)
  )).map(line => ({
    compte_id: Number(line.compte || 0),
    libelle: String(line.label || '').trim() || String(formData.get('libelle') || '').trim(),
    debit: Number(line.debit || 0),
    credit: Number(line.credit || 0)
  }));
  return {
    date_ecriture: String(formData.get('date_ecriture') || ''),
    journal_code: String(formData.get('journal_code') || '').trim().toUpperCase(),
    reference: String(formData.get('reference') || '').trim(),
    libelle: String(formData.get('libelle') || '').trim(),
    monnaie: String(formData.get('monnaie') || '').trim().toUpperCase(),
    lines: prepared
  };
}
async function openAccountingEntryForm(draftId = null) {
  try {
    const [accounts, draft] = await Promise.all([
      fetchReportData('accounting-accounts'),
      draftId ? fetchReportData('accounting-draft', {ecriture_id: draftId}) : Promise.resolve(null)
    ]);
    if (!accounts.length) {
      showToast('Créez d’abord au moins deux comptes comptables pour saisir une écriture.');
      return;
    }
    const currency = document.getElementById('accounting-currency')?.value || 'USD';
    const draftLines = draft?.lines || [];
    const rowCount = Math.max(2, draftLines.length);
    const createLineRow = (index, line = {}) => `
      <div class="accounting-entry-line" style="display:grid;grid-template-columns:1.8fr 1.1fr 1.1fr 1.3fr 0.5fr;gap:8px;align-items:end;padding:10px 0;border-top:1px solid #e8efeb;">
        <label>Compte<select name="line_compte_${index}" required>${accounts.map(account => `<option value="${Number(account.compte_id)}" ${Number(line.compte_id) === Number(account.compte_id) ? 'selected' : ''}>${escapeHtml(account.code)} — ${escapeHtml(account.intitule)}</option>`).join('')}</select></label>
        <label>Libellé de ligne<input name="line_label_${index}" maxlength="255" value="${escapeHtml(line.libelle || '')}" placeholder="Libellé général par défaut"></label>
        <label>Débit<input type="number" min="0" step="0.01" name="line_debit_${index}" value="${Number(line.debit || 0)}"></label>
        <label>Crédit<input type="number" min="0" step="0.01" name="line_credit_${index}" value="${Number(line.credit || 0)}"></label>
        <button type="button" class="icon-action-button" data-account-line-remove="${index}" aria-label="Supprimer cette ligne">×</button>
      </div>`;
    const currencyOptions = [...new Set([currency, draft?.monnaie].filter(Boolean))];
    const modal = document.createElement('div');
    modal.className = 'entity-modal';
    modal.innerHTML = `<section class="entity-dialog"><h2>${draft ? 'Modifier le brouillon comptable' : 'Nouvelle écriture comptable'}</h2><form class="entity-form"><label>Date<input type="date" name="date_ecriture" value="${escapeHtml(draft?.date_ecriture || localDateInputValue(new Date()))}" required></label><label>Code du journal<input name="journal_code" value="${escapeHtml(draft?.journal_code || 'OD')}" maxlength="12" pattern="[A-Za-z0-9_-]{1,12}" title="Utilisez un code de 1 à 12 lettres ou chiffres, sans espace (ex. OD, ACH, VTE)." required placeholder="Ex. OD, ACH, VTE"></label><label>Référence<input name="reference" maxlength="120" value="${escapeHtml(draft?.reference || '')}" required></label><label>Monnaie<select name="monnaie" required>${currencyOptions.map(m => `<option value="${escapeHtml(m)}" ${String(m) === String(draft?.monnaie || currency) ? 'selected' : ''}>${escapeHtml(m)}</option>`).join('')}</select></label><label class="full">Libellé<input name="libelle" maxlength="255" value="${escapeHtml(draft?.libelle || '')}" required></label><div class="full" id="accounting-entry-lines">${Array.from({length: rowCount}, (_, index) => createLineRow(index, draftLines[index] || {})).join('')}</div><div class="entity-modal-actions full"><button type="button" class="modal-cancel">Annuler</button><button type="button" class="text-button" id="accounting-entry-save-draft">Enregistrer le brouillon</button><button type="button" class="text-button" id="accounting-entry-add-line">+ Ajouter une ligne</button><button class="modal-submit">${draft ? 'Valider le brouillon' : 'Valider l’écriture'}</button></div></form></section>`;
    document.body.appendChild(modal);
    const form = modal.querySelector('form');
    const linesContainer = modal.querySelector('#accounting-entry-lines');
    let nextLineIndex = rowCount;
    modal.querySelector('#accounting-entry-add-line').addEventListener('click', () => {
      linesContainer.insertAdjacentHTML('beforeend', createLineRow(nextLineIndex++));
    });
    linesContainer.addEventListener('click', event => {
      const removeButton = event.target.closest('[data-account-line-remove]');
      if (removeButton) removeButton.closest('.accounting-entry-line')?.remove();
    });
    linesContainer.addEventListener('input', event => {
      const amountInput = event.target.closest('input[name^="line_debit_"], input[name^="line_credit_"]');
      if (!amountInput || Number(amountInput.value) <= 0) return;
      const otherSide = amountInput.name.startsWith('line_debit_') ? 'credit' : 'debit';
      const otherInput = amountInput.closest('.accounting-entry-line').querySelector(`input[name^="line_${otherSide}_"]`);
      if (otherInput) otherInput.value = '0';
    });
    modal.querySelector('.modal-cancel').addEventListener('click', () => modal.remove());
    const saveDraftButton = modal.querySelector('#accounting-entry-save-draft');
    saveDraftButton.addEventListener('click', async () => {
      saveDraftButton.disabled = true;
      try {
        const url = `../backend/public/report-data.php?action=accounting-draft${draftId ? `&ecriture_id=${encodeURIComponent(draftId)}` : ''}`;
        const response = await fetch(url, {method: draftId ? 'PUT' : 'POST', headers: {'Content-Type': 'application/json'}, credentials: 'include', body: JSON.stringify(accountingEntryPayload(form))});
        const result = await readJson(response);
        if (!response.ok || !result.success) throw new Error(result.message || 'Enregistrement du brouillon impossible.');
        modal.remove();
        await loadAccountingDrafts();
        showToast('Brouillon comptable enregistré.');
      } catch (error) {
        showToast(error.message);
      } finally {
        if (saveDraftButton.isConnected) saveDraftButton.disabled = false;
      }
    });
    form.addEventListener('submit', async event => {
      event.preventDefault();
      const submitButton = form.querySelector('.modal-submit');
      submitButton.disabled = true;
      try {
        const payload = accountingEntryPayload(form);
        if (payload.lines.length < 2) {
          showToast('Ajoutez au moins deux lignes à l’écriture comptable.');
          return;
        }
        if (payload.lines.some(line => !Number.isFinite(line.debit) || !Number.isFinite(line.credit) || line.debit < 0 || line.credit < 0 || (line.debit > 0 && line.credit > 0) || (line.debit === 0 && line.credit === 0))) {
          showToast('Chaque ligne doit porter un montant au débit ou au crédit, jamais les deux.');
          return;
        }
        const debitTotal = payload.lines.reduce((total, line) => total + line.debit, 0);
        const creditTotal = payload.lines.reduce((total, line) => total + line.credit, 0);
        if (debitTotal <= 0 || Math.abs(debitTotal - creditTotal) > 0.009) {
          showToast(`Écriture non équilibrée. Débit : ${moneyCurrencyLabel(debitTotal, payload.monnaie)} · Crédit : ${moneyCurrencyLabel(creditTotal, payload.monnaie)}.`);
          return;
        }
        if (draftId) {
          const updateResponse = await fetch(`../backend/public/report-data.php?action=accounting-draft&ecriture_id=${encodeURIComponent(draftId)}`, {method: 'PUT', headers: {'Content-Type': 'application/json'}, credentials: 'include', body: JSON.stringify(payload)});
          const updateResult = await readJson(updateResponse);
          if (!updateResponse.ok || !updateResult.success) throw new Error(updateResult.message || 'Mise à jour du brouillon impossible.');
          const response = await fetch('../backend/public/report-data.php?action=accounting-draft-validate', {method: 'POST', headers: {'Content-Type': 'application/json'}, credentials: 'include', body: JSON.stringify({ecriture_id: draftId})});
          const result = await readJson(response);
          if (!response.ok || !result.success) throw new Error(result.message || 'Validation du brouillon impossible.');
        } else {
          const response = await fetch('../backend/public/report-data.php?action=accounting-entry', {method: 'POST', headers: {'Content-Type': 'application/json'}, credentials: 'include', body: JSON.stringify(payload)});
          const result = await readJson(response);
          if (!response.ok || !result.success) throw new Error(result.message || 'Validation de l’écriture impossible.');
        }
        modal.remove();
        await Promise.all([loadAccountingEntryRows(), loadAccountingDrafts(), loadAccountingReport()]);
        showToast(draftId ? 'Brouillon comptable validé.' : 'Écriture comptable enregistrée.');
      } catch (error) {
        showToast(error.message);
      } finally {
        if (submitButton.isConnected) submitButton.disabled = false;
      }
    });
  } catch (error) {
    showToast(error.message);
  }
}
async function openPaymentEntry({title,amount,currency,branchId,referenceTitle,submit,isInbound=false}){
  try{
    const [modesResponse,banksResponse,exchangeResponse]=await Promise.all([
      fetch('../backend/public/auth.php?action=payment-modes',{credentials:'include'}),
      fetch('../backend/public/auth.php?action=banks',{credentials:'include'}),
      isInbound?fetch('../backend/public/auth.php?action=exchange-rates',{credentials:'include',cache:'no-store'}):Promise.resolve(null)
    ]);
    const modesResult=await readJson(modesResponse),banksResult=await readJson(banksResponse);
    if(!modesResponse.ok||!modesResult.success)throw new Error(modesResult.message||'Chargement des modes impossible.');
    if(!banksResponse.ok||!banksResult.success)throw new Error(banksResult.message||'Chargement des banques impossible.');
    const modes=(modesResult.data||[]).sort((a,b)=>Number(String(b.code).toUpperCase()==='CASH')-Number(String(a.code).toUpperCase()==='CASH')),banks=banksResult.data||[];
    if(!modes.length)throw new Error('Aucun mode de paiement actif.');
    let exchangeData={reference_currency:null,currencies:[],rates:[]};
    if(exchangeResponse){const exchangeResult=await readJson(exchangeResponse);if(!exchangeResponse.ok||!exchangeResult.success)throw new Error(exchangeResult.message||'Chargement des taux de change impossible.');exchangeData=exchangeResult.data;}
    const rates=new Map((exchangeData.rates||[]).map(rate=>[rate.monais,Number(rate.taux_vers_reference)]));
    let paymentCurrencies=[currency];
    if(isInbound){
      paymentCurrencies=[...new Set([currency,...(exchangeData.currencies||[]).map(item=>item.type_monais).filter(code=>code===currency||(rates.has(currency)&&rates.has(code)))])];
    }
    let cashboxes=[],page=1,totalPages=1;while(page<=totalPages){const result=await fetchReportPage('cashboxes-list',page);cashboxes.push(...result.rows);totalPages=result.pagination.pages;page++;}
    cashboxes=cashboxes.filter(row=>row.statut==='OUVERTE'&&Number(row.succursale_id)===Number(branchId)).sort((a,b)=>String(a.name).localeCompare(String(b.name),'fr'));
    const currencyOptions=isInbound?`<label class="full">Monnaie reçue<select name="received_monais" required>${paymentCurrencies.map(code=>`<option value="${escapeHtml(code)}"${code===currency?' selected':''}>${escapeHtml(code)}</option>`).join('')}</select></label>`:'';
    const modal=document.createElement('div');modal.className='entity-modal';modal.innerHTML=`<section class="entity-dialog"><h2>${escapeHtml(title)}</h2><p class="panel-subtitle">${escapeHtml(referenceTitle||'')} · À régler : ${moneyCurrencyLabel(amount,currency)}</p><form class="entity-form">${currencyOptions}<label class="full">Mode de paiement<select name="mode_paiement_id" required>${modes.map(mode=>`<option value="${Number(mode.mode_paiement_id)}" data-mode-code="${escapeHtml(mode.code)}" data-requires-cash="${Number(mode.requires_cash)}">${escapeHtml(mode.name)}</option>`).join('')}</select></label><label class="full" data-payment-cash-label>Caisse ou compte de paiement<select name="caisse_id" required></select><small data-no-cashboxes hidden>Aucun compte ouvert ne correspond à ce mode et à cette monnaie.</small><small data-insufficient-funds hidden>Solde insuffisant pour ce montant.</small></label><label class="full" data-payment-bank-label>Banque<select name="banque_id">${banks.map(bank=>`<option value="${Number(bank.banque_id)}">${escapeHtml(bank.name)}${bank.account_number?` · ${escapeHtml(bank.account_number)}`:''}</option>`).join('')}</select><small data-no-banks ${banks.length?'hidden':''}>Créez d’abord une banque dans le module Caisse.</small></label><label class="full" data-payment-reference-label>Référence de transaction<input name="reference" maxlength="120" placeholder="N° transaction Mobile Money ou référence bancaire"></label><label class="full">Montant du paiement<input name="amount" type="number" min="0.01" max="${Number(amount)}" step="0.01" value="${Number(amount)}" required></label><div class="full"><strong data-payment-amount-summary>Reste à payer : ${moneyCurrencyLabel(amount,currency)}</strong></div><div class="entity-modal-actions full"><button type="button" class="modal-cancel">Annuler</button><button class="modal-submit">Enregistrer le paiement</button></div></form></section>`;document.body.appendChild(modal);
    const form=modal.querySelector('form'),modeSelect=form.elements.namedItem('mode_paiement_id'),cashLabel=modal.querySelector('[data-payment-cash-label]'),cashSelect=form.elements.namedItem('caisse_id'),bankLabel=modal.querySelector('[data-payment-bank-label]'),bankSelect=form.elements.namedItem('banque_id'),refLabel=modal.querySelector('[data-payment-reference-label]'),refInput=form.elements.namedItem('reference'),amountInput=form.elements.namedItem('amount'),submitButton=form.querySelector('.modal-submit'),receivedCurrencySelect=form.elements.namedItem('received_monais');
    const amountLabel=amountInput.closest('label');amountLabel.firstChild.textContent=isInbound?'Montant reçu':'Montant versé';
    const rateFor=code=>code===exchangeData.reference_currency?1:rates.get(code);
    const multiplier=()=>{
      const received=receivedCurrencySelect?.value||currency;
      if(received===currency)return 1;
      const receivedRate=rateFor(received),invoiceRate=rateFor(currency);
      if(!Number.isFinite(receivedRate)||!Number.isFinite(invoiceRate)||receivedRate<=0||invoiceRate<=0)return null;
      return receivedRate/invoiceRate;
    };
    const maxReceived=()=>{const appliedRate=multiplier();return appliedRate?Number(amount)/appliedRate:0;};
    const summary=modal.querySelector('[data-payment-amount-summary]');
    const syncMode=()=>{
      const receivedCurrency=receivedCurrencySelect?.value||currency;
      const selected=modeSelect.selectedOptions[0],requiresCash=selected?.dataset.requiresCash==='1',isBank=selected?.dataset.modeCode==='BANK',modeId=Number(modeSelect.value);
      const available=cashboxes.filter(row=>row.monais===receivedCurrency&&Number(row.mode_paiement_id)===modeId);
      cashSelect.innerHTML=available.map(row=>`<option value="${Number(row.caisse_id)}" data-bank-id="${Number(row.banque_id||0)}" data-balance="${Number(row.solde_courant||0)}">${escapeHtml(row.name)} · ${escapeHtml(row.payment_mode)} · Disponible ${moneyCurrencyLabel(row.solde_courant,row.monais)}</option>`).join('');
      cashLabel.hidden=false;cashSelect.required=true;modal.querySelector('[data-no-cashboxes]').hidden=available.length>0;
      const linkedBank=cashSelect.selectedOptions[0]?.dataset.bankId||'';if(linkedBank)bankSelect.value=linkedBank;
      bankLabel.hidden=!isBank;bankSelect.required=isBank;bankSelect.disabled=!isBank||Boolean(linkedBank);modal.querySelector('[data-no-banks]').hidden=banks.length>0;
      refLabel.hidden=requiresCash;refInput.required=!requiresCash;
      const appliedRate=multiplier();
      const maxAmount=maxReceived();amountInput.max=String(maxAmount);const applied=Number(amountInput.value||0)*(appliedRate||0);
      const inverseRate=appliedRate&&appliedRate>0?1/appliedRate:0;
      summary.textContent=isInbound
        ? appliedRate===null?'Taux indisponible : vérifiez les taux configurés pour ces monnaies.'
          : `Imputé à la facture : ${moneyCurrencyLabel(applied,currency)} · Solde : ${moneyCurrencyLabel(amount,currency)}${receivedCurrency!==currency?` · Taux : 1 ${receivedCurrency} = ${appliedRate.toLocaleString('fr-FR',{maximumFractionDigits:8})} ${currency} · Inverse : ${inverseRate.toLocaleString('fr-FR',{maximumFractionDigits:8})} ${receivedCurrency} = 1 ${currency}`:''}`
        : `Reste à payer : ${moneyCurrencyLabel(amount,currency)}`;
      const insufficient=!isInbound&&available.length>0&&Number(amountInput.value)>Number(cashSelect.selectedOptions[0]?.dataset.balance||0)+0.009;
      modal.querySelector('[data-insufficient-funds]').hidden=!insufficient;
      submitButton.disabled=!available.length||(isBank&&!banks.length)||insufficient||appliedRate===null||Number(amountInput.value)>maxAmount+0.009;
    };
    if(isInbound){const max=maxReceived();amountInput.value=max.toFixed(2);amountInput.max=String(max);}
    const setFullAmount=()=>{amountInput.value=maxReceived().toFixed(2);syncMode();};
    const fullAmountButton=document.createElement('button');fullAmountButton.type='button';fullAmountButton.className='text-button';fullAmountButton.textContent='Payer le solde complet';amountLabel.before(fullAmountButton);fullAmountButton.addEventListener('click',setFullAmount);
    modeSelect.addEventListener('change',syncMode);cashSelect.addEventListener('change',syncMode);amountInput.addEventListener('input',syncMode);receivedCurrencySelect?.addEventListener('change',setFullAmount);
    syncMode();modal.querySelector('.modal-cancel').addEventListener('click',()=>modal.remove());
    form.addEventListener('submit',async event=>{event.preventDefault();const payload=Object.fromEntries(new FormData(form));payload.mode_paiement_id=Number(payload.mode_paiement_id);payload.caisse_id=payload.caisse_id?Number(payload.caisse_id):null;payload.banque_id=Number(cashSelect.selectedOptions[0]?.dataset.bankId||payload.banque_id||0)||null;payload.amount=Number(payload.amount);try{await submit(payload);modal.remove();}catch(error){showToast(error.message);}});
  }catch(error){showToast(error.message);}
}
async function openSupplierPayment(button){const amount=Number(button.dataset.supplierDue),currency=button.dataset.supplierCurrency;await openPaymentEntry({title:'Paiement fournisseur',amount,currency,branchId:Number(button.dataset.supplierBranch),referenceTitle:`Approvisionnement ${button.dataset.supplierRef}`,submit:async payload=>{payload.achat_id=Number(button.dataset.supplierPayment);const response=await fetch('../backend/public/auth.php?action=pay-supplier',{method:'POST',headers:{'Content-Type':'application/json'},credentials:'include',body:JSON.stringify(payload)});const result=await readJson(response);if(!response.ok||!result.success)throw new Error(result.message||'Paiement impossible.');showCashConfirmation('Paiement fournisseur enregistré avec succès.');loadAccountingData();if(currentViewName==='cash')loadCashRows();}});}
async function loadBranchDashboard() {
  const target = document.getElementById('branch-product-count'); if (!target) return;
  try {
    const summary = await fetchStockSummary(sessionUser?.succursale_id);
    target.textContent = Number(summary.products_count).toLocaleString('fr-FR');
    setQuantitySummary(document.getElementById('branch-quantity'), summary.branches);
    document.getElementById('branch-alerts').textContent = Number(summary.low_stock_count).toLocaleString('fr-FR');
  } catch (error) { target.textContent = error.message; }
}
async function loadExpiringStock() {
  const anchor = document.getElementById('dash-low-stock')?.closest('.panel') || document.getElementById('stock-rows')?.closest('.panel') || document.getElementById('branch-product-count')?.closest('.dashboard-grid');
  if (!anchor) return;
  try {
    const lots = await fetchReportData('expiring-stock', {jours:'30'});
    let panel = document.getElementById('expiring-stock-panel');
    if (!panel) {
      panel = document.createElement('section');
      panel.className = 'panel';
      panel.id = 'expiring-stock-panel';
      panel.innerHTML = '<div class="panel-header"><div><h2>Produits à surveiller avant expiration</h2><p class="panel-subtitle">Lots périmés ou arrivant à expiration dans les 30 jours</p></div></div><div style="overflow:auto"><table class="data-table"><thead><tr><th>Produit</th><th>Succursale</th><th>Lot d’entrée</th><th>Date d’expiration</th><th>Quantité restante</th><th>État</th></tr></thead><tbody id="expiring-stock-rows"></tbody></table></div>';
      anchor.before(panel);
    }
    const rows = document.getElementById('expiring-stock-rows');
    rows.innerHTML = lots.length ? lots.map(lot => {
      const expired = Number(lot.days_remaining) < 0;
      const today = Number(lot.days_remaining) === 0;
      const state = expired ? 'Expiré' : today ? 'Expire aujourd’hui' : `Dans ${Number(lot.days_remaining)} jour${Number(lot.days_remaining) === 1 ? '' : 's'}`;
      const unit = lot.unit_symbol || lot.unit_name || '';
      return `<tr class="${expired || today ? 'expiration-urgent' : 'expiration-soon'}"><td>${escapeHtml(lot.product_name)} (${escapeHtml(lot.sku)})</td><td>${escapeHtml(lot.branch_name)}</td><td>${escapeHtml(lot.purchase_no)}</td><td>${escapeHtml(lot.date_expiration)}</td><td>${Number(lot.remaining_quantity).toLocaleString('fr-FR')} ${escapeHtml(unit)}</td><td>${statusBadgeMarkup('LOW_STOCK', state)}</td></tr>`;
    }).join('') : '<tr><td colspan="6">Aucun lot n’expire dans les 30 prochains jours.</td></tr>';
  } catch (error) {
    const panel = document.getElementById('expiring-stock-panel');
    if (panel) panel.querySelector('tbody').innerHTML = `<tr><td colspan="6">${escapeHtml(error.message)}</td></tr>`;
  }
}
async function loadSession() {
  try {
    const response = await fetch('../backend/public/auth.php?action=me', {credentials:'include'});
    const result = await readJson(response);
    const enterpriseAccessBlocked = response.status === 403 && String(result.message || '').includes('Accès refusé');
    if (response.status === 401 || enterpriseAccessBlocked || (response.ok && result.success && !result.data)) {
      sessionStorage.removeItem(accessPeriodBannerSessionKey);
      const paymentInvoiceId = Number(new URLSearchParams(window.location.search).get('payment_invoice') || 0);
      const loginUrl = new URL('login.html', window.location.href);
      if (enterpriseAccessBlocked) loginUrl.searchParams.set('reason', 'enterprise-access');
      if (Number.isSafeInteger(paymentInvoiceId) && paymentInvoiceId > 0) {
        loginUrl.searchParams.set('payment_invoice', String(paymentInvoiceId));
      }
      window.location.replace(loginUrl);
      return;
    }
    if (!response.ok || !result.success || !result.data) throw new Error(result.message || 'Le profil de session n’a pas pu être chargé.');
    const user = result.data;
    if (user.type === 'super_admin') { window.location.replace('superadmin.html'); return; }
    sessionUser = user;
    if (accessPeriodBanner) {
      let accessPeriodMessage = '';
      if (user.trial_active) {
        const trialDays = Math.max(1, Number(user.trial_days_remaining) || 1);
        accessPeriodMessage = `Essai gratuit : il vous reste ${trialDays} jour${trialDays > 1 ? 's' : ''} d’utilisation. L’accès sera suspendu à la fin de l’essai si le super administrateur n’active pas l’entreprise.`;
      } else if (user.subscription_active && user.subscription_is_lifetime) {
        accessPeriodMessage = 'Votre accès au système est activé sans limite de durée.';
      } else if (user.subscription_active && user.subscription_expires_at) {
        const accessDays = Math.max(1, Number(user.subscription_days_remaining) || 1);
        const expiration = String(user.subscription_expires_at).slice(0, 10).split('-').reverse().join('/');
        accessPeriodMessage = `Votre accès au système est actif jusqu’au ${expiration}. Il vous reste ${accessDays} jour${accessDays > 1 ? 's' : ''}.`;
      }
      updateAccessPeriodBanner(user, accessPeriodMessage);
    }
    applyEnterpriseTheme(user.interface_theme || user.enterprise_theme_color);
    const localLanguage = localStorage.getItem('westock-language');
    const preferredLanguage = localLanguage || user.preferred_language || 'fr';
    window.setInterfaceLanguage?.(preferredLanguage);
    if (localLanguage && localLanguage !== user.preferred_language) {
      fetch('../backend/public/auth.php?action=preferred-language', {
        method: 'PUT',
        headers: {'Content-Type': 'application/json'},
        credentials: 'include',
        body: JSON.stringify({language: localLanguage}),
      }).then(async response => {
        const result = await readJson(response);
        if (!response.ok || !result.success) throw new Error(result.message || 'La langue ne peut pas être enregistrée.');
        sessionUser.preferred_language = localLanguage;
      }).catch(error => console.error('Enregistrement différé de la langue impossible.', error));
    }
    const name = user.full_name || user.email || 'Utilisateur';
    const initials = name.trim().split(/\s+/).slice(0, 2).map(part => part[0]).join('').toLocaleUpperCase();
    document.querySelectorAll('[data-session-name]').forEach(node => node.textContent = name);
    document.querySelectorAll('[data-session-role]').forEach(node => node.textContent = user.role_name || 'Utilisateur');
    document.querySelectorAll('[data-session-enterprise]').forEach(node => node.textContent = user.enterprise_name || 'Entreprise inconnue');
    document.querySelectorAll('[data-session-branch]').forEach(node => node.textContent = user.branch_name || 'Entreprise mère');
    document.querySelectorAll('[data-context-company]').forEach(node => node.textContent = user.enterprise_name || 'Entreprise inconnue');
    document.querySelectorAll('[data-context-branch]').forEach(node => node.textContent = user.branch_name || 'Entreprise mère');
    document.querySelectorAll('[data-session-avatar]').forEach(node => node.textContent = initials || '—');
    document.querySelectorAll('[data-enterprise-name]').forEach(node => node.textContent = user.enterprise_name || 'Gestion de stock');
    document.querySelectorAll('[data-settings-company]').forEach(node => node.textContent = user.enterprise_name || '—');
    document.querySelectorAll('[data-settings-user]').forEach(node => node.textContent = name);
    document.querySelectorAll('[data-settings-role]').forEach(node => node.textContent = user.role_name || 'Utilisateur');
    applyMenuAccess(user);
    await configureCompanyScope(user);
    const paymentInvoiceId = Number(new URLSearchParams(window.location.search).get('payment_invoice') || 0);
    if (Number.isSafeInteger(paymentInvoiceId) && paymentInvoiceId > 0) {
      navigate('cash', true);
      await openSalePaymentById(paymentInvoiceId);
    } else {
      navigate(routeFromHash(), true);
    }
  } catch (error) { showToast(`Problème de session : ${error.message}`); }
}
async function configureCompanyScope(user) {
  const control = document.getElementById('company-scope-control');
  const select = document.getElementById('company-scope');
  if (!control || !select) return;
  if (!canSelectCompanyBranches(user)) {
    branchOptions = user.succursale_id ? [{succursale_id:user.succursale_id, name:user.branch_name || 'Ma succursale', qr_codes_enabled:user.branch_qr_codes_enabled}] : [];
    control.hidden = true;
    return;
  }
  try {
    branchOptions = await apiGet('succursales');
    control.hidden = branchOptions.length < 2;
    select.innerHTML = '<option value="">Toute l’entreprise</option>' + branchOptions.map(branch => `<option value="${Number(branch.succursale_id)}">${escapeHtml(branch.name)}</option>`).join('');
    select.value = activeBranchId;
    select.onchange = () => {
      activeBranchId = select.value;
      navigate(currentViewName, true);
    };
  } catch (error) {
    control.hidden = true;
    console.error('Chargement des succursales impossible.', error);
  }
}
async function loadStock(page = 1) {
  const rows = document.getElementById('stock-rows'); if (!rows) return;
  try {
    const isBranchScoped = !canSelectCompanyBranches();
    const [stockPage, categoryPage, units, summary] = await Promise.all([apiGetPage('stocks', page), apiGetPage('categories', 1), apiGet('unites_mesure'), fetchStockSummary()]);
    const categories = categoryPage.rows;
    const products = [...new Map(stockPage.rows.map(row => [Number(row.produit_id), row])).values()];
    stockData = {products, stocks:stockPage.rows, categories, branches:branchOptions, units, summary:summary.branches};
    const categoryFilter = document.getElementById('stock-category-filter');
    if (categoryFilter) categoryFilter.innerHTML = '<option value="">Toutes les catégories</option>' + categories.map(category => `<option value="${Number(category.category_id)}">${escapeHtml(category.name)}</option>`).join('');
    renderCategoryRows();
    const branchSelect = document.getElementById('stock-branch');
    branchSelect.hidden = branchOptions.length < 2;
    branchSelect.innerHTML = '<option value="">Toutes les succursales</option>' + branchOptions.map(branch => `<option value="${Number(branch.succursale_id)}">${escapeHtml(branch.name)}</option>`).join('');
    branchSelect.value = activeBranchId || (isBranchScoped ? String(sessionUser.succursale_id) : '');
    document.getElementById('stock-search').oninput = renderStockRows;
    renderBranchStockSummary();
    renderStockRows();
    showPagination(rows, 'stock-products', stockPage.pagination, loadStock, allStockProductRows);
    showPagination(document.getElementById('category-rows'), 'stock-categories', categoryPage.pagination, loadCategoryRows, allStockCategoryRows);
  } catch (error) { rows.innerHTML = `<tr><td colspan="9">${escapeHtml(error.message)}</td></tr>`; }
}
function renderBranchStockSummary() {
  const stockPanel = document.getElementById('stock-rows')?.closest('.panel');
  if (!stockPanel || !branchOptions.length) return;
  let summary = document.getElementById('stock-company-summary');
  if (!summary) {
    summary = document.createElement('section');
    summary.className = 'panel';
    summary.id = 'stock-company-summary';
    summary.innerHTML = '<div class="panel-header"><div><h2>Stock consolidé</h2><p class="panel-subtitle">Total général et répartition actuelle par succursale</p></div></div><div class="dashboard-grid"><article class="stat-card"><span class="stat-label">Stock général</span><div class="stat-value" id="company-stock-total">0</div></article><article class="stat-card"><span class="stat-label">Succursales</span><div class="stat-value" id="company-stock-branch-count">0</div></article></div><div style="overflow:auto"><table class="data-table"><thead><tr><th>Succursale</th><th>Quantité totale</th><th>Alertes de seuil</th></tr></thead><tbody id="company-stock-branches"></tbody></table></div>';
    stockPanel.before(summary);
  }
  const totals = new Map(branchOptions.map(branch => [Number(branch.succursale_id), {name:branch.name, quantities:new Map(), alerts:0}]));
  const grandTotal = new Map();
  for (const stock of stockData.summary) {
    const branch = totals.get(Number(stock.succursale_id));
    if (!branch) continue;
    const unit = stock.unit_abbreviation || stock.unit_name;
    addUnitQuantity(branch.quantities, unit, stock.quantity);
    addUnitQuantity(grandTotal, unit, stock.quantity);
    branch.alerts += Number(stock.alerts || 0);
  }
  const grandTotalElement = document.getElementById('company-stock-total');
  grandTotalElement.textContent = unitTotalsLabel(grandTotal);
  grandTotalElement.classList.add('quantity-by-unit');
  document.getElementById('company-stock-branch-count').textContent = totals.size.toLocaleString('fr-FR');
  document.getElementById('company-stock-branches').innerHTML = [...totals].map(([branchId, branch]) => `<tr${String(branchId) === activeBranchId ? ' class="selected-branch-row"' : ''}><td>${escapeHtml(branch.name)}</td><td>${escapeHtml(unitTotalsLabel(branch.quantities))}</td><td>${branch.alerts.toLocaleString('fr-FR')}</td></tr>`).join('') || '<tr><td colspan="3">Aucune succursale enregistrée.</td></tr>';
}
function renderStockRows() {
  const rows = document.getElementById('stock-rows'); if (!rows) return;
  const branchId = document.getElementById('stock-branch').value;
  const search = document.getElementById('stock-search').value.trim().toLocaleLowerCase();
  const unitNames = Object.fromEntries((stockData.units || []).map(unit => [unit.unite_mesure_id, unit.symbole || unit.name]));
  const stocks = stockData.stocks.filter(stock => !branchId || stock.stock_id === null || Number(stock.succursale_id) === Number(branchId));
  const categoryId = document.getElementById('stock-category-filter')?.value || '';
  const products = stockData.products.filter(product => Number(product.is_active ?? 1) === 1 && `${product.name} ${product.sku} ${product.code_barre || ''}`.toLocaleLowerCase().includes(search) && (!categoryId || Number(product.category_id) === Number(categoryId)));
  const filteredProducts = products.filter(product => {
    const productStocks = stocks.filter(stock => Number(stock.produit_id) === Number(product.produit_id));
    const quantity = productStocks.reduce((sum, stock) => sum + Number(stock.quantity || 0), 0);
    const threshold = productStocks.reduce((sum, stock) => sum + Number(stock.min_stock_level || 0), 0);
    return stockStateFilter === 'all' || (stockStateFilter === 'empty' && quantity === 0) || (stockStateFilter === 'low' && quantity > 0 && quantity <= threshold) || (stockStateFilter === 'available' && quantity > threshold);
  });
  document.getElementById('stock-count').textContent = `${filteredProducts.length} produit${filteredProducts.length > 1 ? 's' : ''} référencé${filteredProducts.length > 1 ? 's' : ''}`;
  if (!filteredProducts.length) {
    rows.innerHTML = '<tr class="stock-empty-row"><td colspan="4">Aucun produit ne correspond à ces filtres.</td></tr>';
    document.getElementById('stock-product-details').innerHTML = '<p class="kicker">SÉLECTION</p><h2>Fiche produit</h2><p class="stock-details-empty">Aucun produit à afficher avec ces filtres.</p>';
    return;
  }
  if (!filteredProducts.some(product => Number(product.produit_id) === selectedStockProductId)) selectedStockProductId = Number(filteredProducts[0].produit_id);
  rows.innerHTML = filteredProducts.map(product => renderStockProductRow(product, stocks.filter(stock => Number(stock.produit_id) === Number(product.produit_id)), unitNames[product.unite_de_mesure])).join('');
  renderSelectedStockProduct(filteredProducts.find(product => Number(product.produit_id) === selectedStockProductId), stocks, unitNames);
  renderCategoryRows();
}
function renderStockProductRow(product, productStocks, unitOverride = '') {
  const quantity = productStocks.reduce((sum, stock) => sum + Number(stock.quantity || 0), 0);
  const threshold = productStocks.reduce((sum, stock) => sum + Number(stock.min_stock_level || 0), 0);
  const status = quantity === 0 ? ['Rupture','danger'] : quantity <= threshold ? ['Stock bas','danger'] : ['En stock','success'];
  const unit = unitOverride || product.unit_abbreviation || product.unit_name || '';
  const isSelected = Number(product.produit_id) === selectedStockProductId;
  return `<tr class="stock-product-card${isSelected ? ' selected' : ''}" data-stock-product-id="${Number(product.produit_id)}"><td class="stock-card-identity"><span class="stock-card-sku">${escapeHtml(product.sku)}</span><strong>${escapeHtml(product.name)}</strong><small>${escapeHtml(product.category_name || 'Sans catégorie')}${product.code_barre ? ` · CB ${escapeHtml(product.code_barre)}` : ''}</small></td><td class="stock-card-quantity"><strong>${quantity.toLocaleString('fr-FR')} <small>${escapeHtml(unit)}</small></strong><span class="status ${status[1]}">${status[0]}</span></td><td class="stock-card-price"><span>Prix de vente</span><strong>${Number(product.unit_price || 0).toFixed(2)} ${escapeHtml(product.monais || '')}</strong></td><td class="stock-card-open"><button type="button" class="stock-card-select" data-select-stock-product="${Number(product.produit_id)}" aria-label="Afficher les détails de ${escapeHtml(product.name)}">Détails <span aria-hidden="true">›</span></button></td></tr>`;
}
function renderSelectedStockProduct(product, stocks, unitNames) {
  const details = document.getElementById('stock-product-details');
  if (!details || !product) return;
  const productStocks = stocks.filter(stock => Number(stock.produit_id) === Number(product.produit_id));
  const quantity = productStocks.reduce((sum, stock) => sum + Number(stock.quantity || 0), 0);
  const threshold = productStocks.reduce((sum, stock) => sum + Number(stock.min_stock_level || 0), 0);
  const status = quantity === 0 ? ['Rupture', 'danger'] : quantity <= threshold ? ['Stock bas', 'danger'] : ['En stock', 'success'];
  const unit = unitNames[product.unite_de_mesure] || product.unit_abbreviation || product.unit_name || '';
  const stockCardButton = hasAccess('voir_stock') ? `<button type="button" class="stock-detail-action" data-stock-card="${Number(product.produit_id)}">Fiche de stock</button>` : '';
  const adjustButton = hasAccess('modifier_stock') ? `<button type="button" class="stock-detail-action stock-detail-primary" data-stock-edit="${Number(product.produit_id)}">Ajuster le stock</button>` : '';
  const editButton = hasAccess('modifier_produit') ? `<button type="button" class="stock-detail-action" data-product-edit="${Number(product.produit_id)}">Modifier le produit</button>` : '';
  const deleteButton = hasAccess('supprimer_produit') ? `<button type="button" class="stock-detail-action stock-detail-danger" data-product-delete="${Number(product.produit_id)}">Supprimer</button>` : '';
  details.innerHTML = `<p class="kicker">PRODUIT SÉLECTIONNÉ</p><div class="stock-detail-heading"><span class="stock-detail-mark" aria-hidden="true">▦</span><div><h2>${escapeHtml(product.name)}</h2><p>${escapeHtml(product.sku)} · ${escapeHtml(product.category_name || 'Sans catégorie')}</p></div></div><div class="stock-detail-status"><span class="status ${status[1]}">${status[0]}</span><span>Seuil : ${threshold.toLocaleString('fr-FR')} ${escapeHtml(unit)}</span></div><div class="stock-detail-quantity"><span>Quantité disponible</span><strong>${quantity.toLocaleString('fr-FR')} <small>${escapeHtml(unit)}</small></strong></div><dl class="stock-detail-facts">${product.code_barre ? `<div><dt>Code-barres</dt><dd>${escapeHtml(product.code_barre)}</dd></div>` : ''}<div><dt>Prix de vente</dt><dd>${Number(product.unit_price || 0).toFixed(2)} ${escapeHtml(product.monais || '')}</dd></div><div><dt>Prix d’achat</dt><dd>${Number(product.cost_price || 0).toFixed(2)} ${escapeHtml(product.monais || '')}</dd></div><div><dt>Unité de mesure</dt><dd>${escapeHtml(product.unit_name || unit || '—')}</dd></div></dl>${product.description ? `<p class="stock-detail-description">${escapeHtml(product.description)}</p>` : ''}<div class="stock-detail-actions">${adjustButton}${stockCardButton}${editButton}${deleteButton}</div>`;
}
async function allStockProductRows() {
  const branchId = document.getElementById('stock-branch')?.value || '';
  const allStocks = await apiGet('stocks', branchId);
  const search = document.getElementById('stock-search')?.value.trim().toLocaleLowerCase() || '';
  const products = [...new Map(allStocks.map(stock => [Number(stock.produit_id), stock])).values()]
    .filter(product => `${product.name} ${product.sku}`.toLocaleLowerCase().includes(search));
  return products.length ? products.map(product => renderStockProductRow(
    product,
    allStocks.filter(stock => Number(stock.produit_id) === Number(product.produit_id))
  )).join('') : '<tr><td colspan="9">Aucun produit. Utilisez « Créer un produit » pour commencer.</td></tr>';
}
async function allStockCategoryRows() {
  const categories = await apiGet('categories');
  return categories.length ? categories.map(category => `<tr><td>${escapeHtml(category.name)}</td><td>${escapeHtml(category.description || '—')}</td><td>${hasAccess('modifier_stock') ? `<button class="text-button" data-category-edit="${Number(category.category_id)}">Modifier</button> <button class="text-button" data-category-delete="${Number(category.category_id)}">Supprimer</button>` : '—'}</td></tr>`).join('') : '<tr><td colspan="3">Aucune catégorie enregistrée.</td></tr>';
}
function renderCategoryRows() {
  const body = document.getElementById('category-rows');
  if (!body) return;
  body.innerHTML = stockData.categories.length ? stockData.categories.map(category => `<tr><td>${escapeHtml(category.name)}</td><td>${escapeHtml(category.description || '—')}</td><td>${hasAccess('modifier_stock') ? `<button class="text-button" data-category-edit="${Number(category.category_id)}">Modifier</button> <button class="text-button" data-category-delete="${Number(category.category_id)}">Supprimer</button>` : '—'}</td></tr>`).join('') : '<tr><td colspan="3">Aucune catégorie enregistrée.</td></tr>';
}
async function loadCategoryRows(page = 1) {
  try {
    const result = await apiGetPage('categories', page);
    stockData.categories = result.rows;
    renderCategoryRows();
    showPagination(document.getElementById('category-rows'), 'stock-categories', result.pagination, loadCategoryRows, allStockCategoryRows);
  } catch (error) { showLoadError('category-rows', error, 3); }
}
function openUnitManager() {
  if (!sessionUser?.is_company_admin) return;
  unitManagerModal?.remove();
  const modal = document.createElement('div');
  unitManagerModal = modal;
  modal.className = 'entity-modal';
  modal.innerHTML = `<section class="entity-dialog unit-manager-dialog"><div class="unit-manager-heading"><div><span class="kicker">ADMINISTRATION ENTREPRISE</span><h2>Unités de mesure</h2><p>Gérez les unités proposées lors de la création des produits.</p></div><button type="button" class="modal-cancel" data-unit-manager-close aria-label="Fermer">×</button></div><div class="unit-manager-actions"><span>Unités enregistrées pour votre entreprise</span><button type="button" class="primary-button" data-unit-create><span aria-hidden="true">+</span> Ajouter une unité</button></div><div class="unit-manager-table-wrap"><table class="data-table"><thead><tr><th>Unité de mesure</th><th>Symbole</th><th>Actions</th></tr></thead><tbody data-unit-rows><tr><td colspan="3">Chargement…</td></tr></tbody></table></div><p class="unit-manager-note">Une unité utilisée par un produit doit être réaffectée avant sa suppression.</p></section>`;
  document.body.appendChild(modal);
  const render = async () => {
    const rows = modal.querySelector('[data-unit-rows]');
    if (!rows || !modal.isConnected) return;
    rows.innerHTML = '<tr><td colspan="3">Chargement…</td></tr>';
    try {
      const units = await apiGet('unites_mesure');
      if (!modal.isConnected) return;
      rows.innerHTML = units.length ? units.map(unit => `<tr><td>${escapeHtml(unit.name)}</td><td><span class="unit-symbol-badge">${escapeHtml(unit.symbole || '—')}</span></td><td><div class="user-action-group"><button type="button" class="user-action-button user-action-edit" data-unit-edit="${Number(unit.unite_mesure_id)}"><span aria-hidden="true">✎</span> Modifier</button><button type="button" class="user-action-button user-action-delete" data-unit-delete="${Number(unit.unite_mesure_id)}"><span aria-hidden="true">×</span> Supprimer</button></div></td></tr>`).join('') : '<tr><td colspan="3">Aucune unité enregistrée.</td></tr>';
    } catch (error) {
      rows.innerHTML = `<tr><td colspan="3">${escapeHtml(error.message)}</td></tr>`;
    }
  };
  refreshUnitManager = render;
  modal.querySelector('[data-unit-manager-close]').addEventListener('click', () => {
    modal.remove();
    if (unitManagerModal === modal) { unitManagerModal = null; refreshUnitManager = null; }
  });
  modal.addEventListener('click', event => {
    if (event.target === modal) modal.querySelector('[data-unit-manager-close]').click();
  });
  modal.querySelector('[data-unit-create]').addEventListener('click', () => openEntityForm('unit'));
  render();
}
function openEntityForm(type, entity = null) {
  const definitions = {
    product: {title: 'Créer un produit', endpoint: '../backend/public/api.php?resource=produits', fields: '<label>Référence du produit<input name="sku" required></label><label>Nom du produit<input name="name" required></label><label>Catégorie<select name="category_id" id="product-category"><option value="">Sans catégorie</option></select></label><label>Prix de vente<input name="unit_price" type="number" min="0" step="0.01" required></label><label>Prix d’achat<input name="cost_price" type="number" min="0" step="0.01" value="0" required></label><label>Seuil d’alerte du stock<input name="min_stock_level" type="number" min="0" step="1" value="5" required><small>Une alerte s’affiche lorsque le stock atteint ce niveau.</small></label><label>Unit&eacute; de mesure<select name="unite_de_mesure" id="product-unit" required><option value="">Chargement...</option></select></label><label>Type de quantité<select name="quantite_fractionnaire"><option value="0">Entière (ex. motos)</option><option value="1">Fractionnaire (ex. poids ou volume)</option></select></label><label>Monnaie du prix<select name="monais" id="product-currency" required><option value="">Chargement des monnaies…</option></select></label><label><span>Produit périssable</span><input name="est_perisable" type="checkbox" value="1" id="perishable-field"></label><label class="full">Description<textarea name="description"></textarea></label>'},
    unit: {title: 'Enregistrer une unit&eacute; de mesure', endpoint: '../backend/public/api.php?resource=unites_mesure', fields: '<label>Unit&eacute; de mesure<input name="name" required maxlength="50" placeholder="Ex. Kilogramme"></label><label>Symbole<input name="symbole" required maxlength="15" placeholder="Ex. kg"></label>'},
    branch: {title:'Créer une succursale', endpoint:'../backend/public/api.php?resource=succursales', fields:'<label>Nom de la succursale<input name="name" required maxlength="100"></label><label>Code unique<input name="code" required maxlength="20" placeholder="Ex. MAG-01"></label><label class="full"><span>Définir comme succursale mère</span><input name="est_sucursal_mere" type="checkbox" value="1"></label><label class="full"><span>Partager les produits du catalogue de la succursale mère</span><input name="partager_produits_mere" type="checkbox" value="1" checked><small>Le stock reste propre à cette succursale.</small></label><label class="full"><span>Autoriser les QR codes dans cette succursale</span><input name="qr_codes_enabled" type="checkbox" value="1"><small>Les QR nécessitent aussi l’autorisation de l’entreprise.</small></label><label class="full">Adresse<textarea name="address"></textarea></label><label>Téléphone<input name="phone" data-company-phone maxlength="20"></label>'},
    client: {title:'Cr\u00e9er un client', endpoint:'../backend/public/api.php?resource=clients', fields:'<label>Nom du client<input name="name" required maxlength="100"></label><label>Adresse \u00e9lectronique<input name="email" type="email" maxlength="100"></label><label>T\u00e9l\u00e9phone<input name="phone" maxlength="20"></label><label class="full">Adresse<textarea name="address"></textarea></label>'},
    supplier: {title:'Créer un fournisseur', endpoint:'../backend/public/api.php?resource=fournisseurs', fields:'<label>Nom du fournisseur<input name="name" required maxlength="100"></label><label>Personne de contact<input name="contact_name" maxlength="100"></label><label>Adresse électronique<input name="email" type="email" maxlength="100"></label><label>Téléphone<input name="phone" data-company-phone maxlength="20"><small>Un numéro qui commence par 0 sera enregistré avec +243 à la place du premier 0.</small></label><label class="full">Adresse<textarea name="address"></textarea></label>'},
    user: {title: 'Créer un utilisateur', endpoint: '../backend/public/auth.php?action=create-user', fields: '<label>Nom complet<input name="full_name" required></label><label>Nom d’utilisateur<input name="username" required></label><label>Adresse électronique<input name="email" type="email" required></label><label>Mot de passe<input name="password" type="password" minlength="4" data-password-feedback required></label><label>Rôle d’accès<select name="role_id" id="user-role" required><option value="">Chargement des rôles…</option></select></label><label>Succursale<select name="succursale_id" id="user-branch"><option value="">Entreprise mère (sans succursale)</option></select></label><label class="full"><span>Compte actif</span><input name="is_active" type="checkbox" value="1" checked></label>'},
    role: {title: 'Créer un rôle', endpoint: '../backend/public/auth.php?action=create-role', fields: '<label>Nom du rôle<input name="role_name" placeholder="Ex. Responsable stock" required></label><label class="full">Description<textarea name="description"></textarea></label><fieldset class="full" style="border:1px solid #e6ebe7;border-radius:7px;padding:12px"><legend>Droits d’accès</legend><label><input type="checkbox" name="permissions" value="vente"> Accès aux ventes</label><label><input type="checkbox" name="permissions" value="caisse"> Accès à la caisse</label><label><input type="checkbox" name="permissions" value="stock"> Accès au stock et aux produits</label><label><input type="checkbox" name="permissions" value="gestion_risque_stock"> Gestion des risques de stock</label><label><input type="checkbox" name="permissions" value="approvisionnement"> Accès aux approvisionnements</label><label><input type="checkbox" name="permissions" value="clients"> Gestion des clients</label><label><input type="checkbox" name="permissions" value="comptabilite"> Accès à la comptabilité</label><label><input type="checkbox" name="permissions" value="demandes"> Gestion des demandes dans la succursale</label></fieldset>'},
    category: {title: 'Créer une catégorie', endpoint: '../backend/public/api.php?resource=categories', fields: '<label>Nom de la catégorie<input name="name" required maxlength="100"></label><label class="full">Description<textarea name="description"></textarea></label>'},
    purchase: {title: 'Créer un approvisionnement', endpoint: '../backend/public/auth.php?action=create-purchase', fields: '<label id="purchase-reference-label">Référence<input name="purchase_no" required maxlength="50"></label><label>Opération<select name="movement_type" id="purchase-operation"><option value="IN">Entrée — augmenter le stock</option><option value="OUT">Sortie — diminuer le stock</option></select></label><div id="purchase-supplier-fields" class="full"><label>Rechercher un fournisseur<input type="search" id="purchase-supplier-search" placeholder="Nom ou contact"></label><label>Fournisseur<select name="fournisseur_id" id="purchase-supplier" required><option value="">Chargement…</option></select></label><button type="button" class="text-button full" id="purchase-add-supplier">+ Créer un fournisseur</button><div class="full" id="purchase-new-supplier" hidden><label>Nom du fournisseur<input id="new-supplier-name" maxlength="100"></label><label>Personne de contact<input id="new-supplier-contact" maxlength="100"></label><label>Adresse électronique<input id="new-supplier-email" type="email" maxlength="100"></label><label>Téléphone<input id="new-supplier-phone" maxlength="20"></label><label class="full">Adresse<textarea id="new-supplier-address"></textarea></label><button type="button" class="modal-submit" id="purchase-save-supplier">Enregistrer le fournisseur</button></div></div><label id="purchase-reason-field" hidden class="full">Motif de sortie<input name="motif_sortie" maxlength="255" placeholder="Ex. Vente, casse, transfert..."></label><label>Rechercher un produit<input type="search" id="purchase-product-search" placeholder="Nom ou référence du produit"></label><label>Produit<select name="produit_id" id="purchase-product" required><option value="">Chargement…</option></select></label><label>Quantité<input name="quantity" type="number" min="1" step="1" required></label><label id="purchase-cost-choice" class="full"><input type="checkbox" id="purchase-use-product-cost" name="use_product_cost" checked> Utiliser le cout enregistre dans la fiche du produit</label><label id="purchase-custom-cost-field" hidden>Autre cout unitaire<input name="unit_cost" type="number" min="0" step="0.01" value="0"></label><label>Traitement<select name="status"><option value="PENDING" selected>En attente — aucun mouvement de stock</option><option value="RECEIVED">Valider et appliquer au stock</option><option value="CANCELLED">Annuler sans mouvement</option></select></label>'}
  };
  const definition = definitions[type];
  if (!definition) return;
  const modalHint = type === 'product'
    ? 'Le produit est ajouté au catalogue de toute l’entreprise. Les quantités de stock se gèrent ensuite par succursale.'
    : 'Les données seront enregistrées dans votre entreprise selon vos droits d’accès.';
  const modal = document.createElement('div');
  modal.className = 'entity-modal';
  const entityTitle = type === 'unit' && entity ? 'Modifier une unit&eacute; de mesure' : (entity ? definition.title.replace('Créer', 'Modifier') : definition.title);
  modal.innerHTML = `<section class="entity-dialog"><h2>${entityTitle}</h2><p>${modalHint}</p><form class="entity-form">${definition.fields}<div class="entity-modal-actions full"><button type="button" class="modal-cancel">Annuler</button><button class="modal-submit">${entity ? 'Enregistrer les modifications' : 'Enregistrer'}</button></div></form></section>`;
  if (type === 'product') {
    const trackingLabel = modal.querySelector('[name="quantite_fractionnaire"]').closest('label');
    trackingLabel.outerHTML = '<fieldset class="product-tracking-type"><legend>Type de suivi</legend><label><input type="radio" name="quantite_fractionnaire" value="0" required> Individuel</label><label><input type="radio" name="quantite_fractionnaire" value="1" required> Quantité</label></fieldset>';
    const barcodeLabel = document.createElement('label');
    barcodeLabel.className = 'product-barcode-field';
    barcodeLabel.innerHTML = `<span>Code-barres (facultatif)</span><div class="product-barcode-control"><input name="code_barre" maxlength="100" autocomplete="off" value="${escapeHtml(entity?.code_barre || '')}" placeholder="Saisir ou scanner le code"><button type="button" class="barcode-scan-button" data-product-barcode-scan aria-label="Scanner le code-barres"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8V5a1 1 0 0 1 1-1h3m8 0h3a1 1 0 0 1 1 1v3M4 16v3a1 1 0 0 0 1 1h3m8 0h3a1 1 0 0 0 1-1v-3"/><path d="M8 12h8m-7-3v6m6-6v6"/></svg></button></div>`;
    modal.querySelector('[name="sku"]').closest('label').after(barcodeLabel);
  }
  if (type === 'purchase') {
    modal.querySelector('#purchase-add-supplier')?.remove();
    modal.querySelector('#purchase-new-supplier')?.remove();
  }
  document.body.appendChild(modal);
  const form = modal.querySelector('form');
  if (type === 'product') {
    modal.querySelector('[data-product-barcode-scan]').addEventListener('click', () => openCameraCodeScanner({
      title: 'Scanner un code-barres produit',
      placeholder: 'Code-barres du produit',
      onCode: value => { form.elements.namedItem('code_barre').value = value; },
    }));
  }
  if (type === 'purchase') {
    form.elements.namedItem('quantity').min = '0.001';
    form.elements.namedItem('quantity').step = 'any';
  }
  const formMessage = document.createElement('div');
  formMessage.className = 'entity-form-message full';
  formMessage.setAttribute('role', 'alert');
  formMessage.setAttribute('aria-live', 'assertive');
  formMessage.hidden = true;
  form.insertBefore(formMessage, form.firstChild);
  const showFormError = message => {
    formMessage.textContent = message;
    formMessage.hidden = false;
    formMessage.scrollIntoView({block:'nearest', behavior:'smooth'});
  };
  form.addEventListener('input', () => { formMessage.hidden = true; });
  form.addEventListener('change', () => { formMessage.hidden = true; });
  let selectedPerishableProduct = null;
  if (type === 'role') {
    const legacyClientLabel = form.querySelector('input[name="permissions"][value="clients"]')?.closest('label');
    const permissionFieldset = legacyClientLabel?.closest('fieldset');
    legacyClientLabel?.remove();
    if (permissionFieldset) {
      for (const [value, text] of [['voir_clients', 'Consulter les clients'], ['gerer_clients', 'Gérer les clients']]) {
        const label = document.createElement('label');
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.name = 'permissions';
        checkbox.value = value;
        label.append(checkbox, ` ${text}`);
        permissionFieldset.append(label);
      }
    }
    form.querySelectorAll('input[name="permissions"]').forEach(input => {
      const label = input.closest('label');
      if (label) label.hidden = !isRoleGroupModuleEnabled(input.value);
    });
  }
  if (type === 'purchase') {
    const branchLabel = document.createElement('label');
    branchLabel.textContent = 'Succursale de destination';
    const purchaseBranchSelect = document.createElement('select');
    purchaseBranchSelect.name = 'succursale_id';
    purchaseBranchSelect.required = true;
    const mainBranch = branchOptions.find(branch => Number(branch.est_sucursal_mere) === 1) || branchOptions[0];
    const canChooseBranch = canSelectCompanyBranches();
    purchaseBranchSelect.innerHTML = branchOptions.map(branch => `<option value="${Number(branch.succursale_id)}">${escapeHtml(branch.name)}</option>`).join('');
    if (!branchOptions.length && sessionUser?.succursale_id) purchaseBranchSelect.innerHTML = `<option value="${Number(sessionUser.succursale_id)}">${escapeHtml(sessionUser.branch_name || 'Ma succursale')}</option>`;
    purchaseBranchSelect.value = String(activeBranchId || sessionUser?.succursale_id || mainBranch?.succursale_id || '');
    branchLabel.appendChild(purchaseBranchSelect);
    branchLabel.hidden = !canChooseBranch;
    formMessage.after(branchLabel);
    const expirationLabel = document.createElement('label');
    expirationLabel.className = 'full';
    expirationLabel.innerHTML = 'Date d’expiration du lot<input type="date" name="date_expiration">';
    expirationLabel.hidden = true;
    const lotLabel = document.createElement('label');
    lotLabel.className = 'full';
    lotLabel.innerHTML = 'Répartition automatique (date d’expiration la plus proche d’abord)<div class="perishable-allocation-preview">Sélectionnez un produit et une quantité pour voir la répartition.</div>';
    lotLabel.hidden = true;
    const quantityLabel = form.querySelector('[name="quantity"]').closest('label');
    quantityLabel.before(expirationLabel, lotLabel);
    const operation = modal.querySelector('#purchase-operation');
    const purchaseReference = form.elements.namedItem('purchase_no');
    const purchaseReferenceLabel = modal.querySelector('#purchase-reference-label');
    const supplierFields = modal.querySelector('#purchase-supplier-fields');
    const reasonField = modal.querySelector('#purchase-reason-field');
    const reasonInput = reasonField.querySelector('input');
    const costChoice = modal.querySelector('#purchase-cost-choice');
    const customCost = modal.querySelector('#purchase-custom-cost-field');
    const useProductCost = modal.querySelector('#purchase-use-product-cost');
    const supplierSearchInput = modal.querySelector('#purchase-supplier-search');
    const expirationInput = expirationLabel.querySelector('input');
    const lotPreview = lotLabel.querySelector('.perishable-allocation-preview');
    const quantityInput = form.querySelector('[name="quantity"]');
    const refreshPerishableFields = async () => {
      const perishable = Number(selectedPerishableProduct?.est_perisable) === 1;
      const outgoing = operation.value === 'OUT';
      const showExpiration = perishable && !outgoing;
      expirationLabel.hidden = !showExpiration;
      expirationLabel.style.display = showExpiration ? '' : 'none';
      lotLabel.hidden = !perishable || !outgoing;
      expirationInput.required = perishable && !outgoing;
      if (!perishable) expirationInput.value = '';
      if (!perishable || !outgoing) lotPreview.textContent = 'La répartition automatique s’affichera pour une sortie périssable.';
      if (perishable && outgoing && selectedPerishableProduct) {
        lotPreview.textContent = 'Calcul de la répartition…';
        try {
          const lots = await fetchReportData('perishable-lots', {produit_id:selectedPerishableProduct.produit_id, succursale_id:purchaseBranchSelect.value});
          let needed = Math.max(0, Number(quantityInput.value || 0));
          let available = lots.reduce((sum, lot) => sum + Number(lot.remaining_quantity), 0);
          const selectedUnit = units.find(unit => Number(unit.unite_mesure_id) === Number(selectedPerishableProduct.unite_de_mesure));
          const unitLabel = selectedUnit?.symbole || selectedUnit?.name || 'unité';
          const plan = [];
          for (const lot of lots) {
            if (needed <= 0) break;
            const allocated = Math.min(needed, Number(lot.remaining_quantity));
            if (allocated > 0) plan.push(`<li>${allocated} ${escapeHtml(unitLabel)} · lot ${escapeHtml(lot.purchase_no)} · expiration ${escapeHtml(lot.date_expiration)}</li>`);
            needed -= allocated;
          }
          lotPreview.innerHTML = !lots.length
            ? 'Aucun lot disponible pour cette succursale.'
            : `${available < Number(quantityInput.value || 0) ? `<strong>Stock insuffisant dans les lots (${available} disponible${available === 1 ? '' : 's'}).</strong>` : '<strong>Sortie proposée :</strong>'}<ul>${plan.join('') || '<li>Saisissez la quantité à sortir.</li>'}</ul>`;
        } catch (error) {
          lotPreview.textContent = 'Chargement des lots impossible.';
          showToast(error.message);
        }
      } else {
        lotPreview.textContent = 'Sélectionnez un produit et une quantité pour voir la répartition.';
      }
    };
    const syncPurchaseFields = () => {
      const outgoing = operation.value === 'OUT';
      purchaseReference.required = !outgoing;
      purchaseReferenceLabel.firstChild.textContent = outgoing ? 'Référence (facultative)' : 'Référence';
      supplierFields.hidden = outgoing;
      supplierFields.style.display = outgoing ? 'none' : '';
      reasonField.hidden = !outgoing;
      reasonField.style.display = outgoing ? '' : 'none';
      reasonInput.required = outgoing;
      if (!outgoing) reasonInput.value = '';
      costChoice.hidden = outgoing;
      const showCustomCost = !outgoing && !useProductCost.checked;
      customCost.hidden = !showCustomCost;
      // Le style explicite garantit que le champ reste masqué malgré les styles des formulaires.
      customCost.style.display = showCustomCost ? '' : 'none';
      customCost.querySelector('input').required = showCustomCost;
      if (outgoing) {
        supplierSearchInput.value = '';
        modal.querySelector('#purchase-supplier').value = '';
        modal.querySelector('#purchase-supplier-options')?.setAttribute('hidden', '');
        supplierSearchInput.setAttribute('aria-expanded', 'false');
      }
    };
    operation.addEventListener('change', syncPurchaseFields);
    operation.addEventListener('change', refreshPerishableFields);
    purchaseBranchSelect.addEventListener('change', refreshPerishableFields);
    quantityInput.addEventListener('input', refreshPerishableFields);
    useProductCost.addEventListener('change', syncPurchaseFields);
    syncPurchaseFields();
    const supplierSearch = modal.querySelector('#purchase-supplier-search');
    const productSearch = modal.querySelector('#purchase-product-search');
    const supplierSelect = modal.querySelector('#purchase-supplier');
    const productSelect = modal.querySelector('#purchase-product');
    productSearch.setAttribute('list', 'purchase-product-options');
    productSearch.required = true;
    const supplierLabel = supplierSearch.closest('label');
    supplierLabel.firstChild.textContent = 'Fournisseur (facultatif)';
    supplierLabel.insertAdjacentHTML('beforeend', '<input type="hidden" name="fournisseur_id" id="purchase-supplier">');
    supplierSearch.setAttribute('aria-autocomplete', 'list');
    supplierSearch.setAttribute('aria-controls', 'purchase-supplier-options');
    supplierSearch.setAttribute('aria-expanded', 'false');
    supplierLabel.insertAdjacentHTML('afterend', '<div class="supplier-suggestions full" id="purchase-supplier-options" role="listbox" hidden></div>');
    productSearch.closest('label').insertAdjacentHTML('beforeend', '<datalist id="purchase-product-options"></datalist><input type="hidden" name="produit_id" id="purchase-product">');
    supplierSelect.closest('label').remove();
    productSelect.closest('label').remove();
  }
  if (type === 'user') form.elements.namedItem('password').required = !entity;
  if (type === 'product' && entity) form.elements.namedItem('min_stock_level').closest('label').hidden = true;
  if (entity) {
    Object.entries(entity).forEach(([name, value]) => {
      const field = form.elements.namedItem(name);
      if (!field || field.tagName === 'SELECT') return;
      if (field.type === 'checkbox') field.checked = Number(value) === 1;
      else field.value = value ?? '';
    });
  }
  if (type === 'user') {
    Promise.all([apiGet('roles'), apiGet('succursales')]).then(([roles, branches]) => {
      const roleSelect = modal.querySelector('#user-role');
      roleSelect.innerHTML = '<option value="">Choisir un rôle</option>' + roles.map(role => `<option value="${Number(role.role_id)}">${escapeHtml(role.role_name)}</option>`).join('');
      const branchSelect = modal.querySelector('#user-branch');
      branchSelect.innerHTML = canSelectCompanyBranches() ? '<option value="">Entreprise mère (sans succursale)</option>' : '';
      branchSelect.insertAdjacentHTML('beforeend', branches.map(branch => `<option value="${Number(branch.succursale_id)}">${escapeHtml(branch.name)}</option>`).join(''));
      if (!canSelectCompanyBranches()) branchSelect.disabled = true;
      if (entity) { roleSelect.value = entity.role_id; branchSelect.value = entity.succursale_id || ''; }
      else if (!canSelectCompanyBranches()) branchSelect.value = String(sessionUser.succursale_id);
      hideFixedBranchChoice(branchSelect);
    }).catch(error => showToast(error.message));
  }
  if (type === 'role' && entity) {
    let granted = entity.permissions;
    if (typeof granted === 'string') { try { granted = JSON.parse(granted); } catch { granted = []; } }
    if (!Array.isArray(granted)) granted = [];
    const groupRights = {
      vente: ['voir_ventes', 'creer_ventes', 'modifier_ventes'],
      caisse: ['voir_caisse', 'creer_caisse', 'modifier_caisse', 'supprimer_caisse'],
      stock: ['voir_stock', 'modifier_stock', 'creer_produit', 'modifier_produit', 'supprimer_produit', 'voir_succursales', 'voir_fournisseurs', 'creer_fournisseurs', 'modifier_fournisseurs', 'supprimer_fournisseurs', 'voir_approvisionnements', 'creer_approvisionnements'],
      gestion_risque_stock: ['voir_risques_stock'],
      approvisionnement: ['voir_stock', 'voir_succursales', 'voir_fournisseurs', 'creer_fournisseurs', 'voir_approvisionnements', 'creer_approvisionnements'],
      voir_clients: ['voir_clients'],
      gerer_clients: ['voir_clients', 'gerer_clients'],
      comptabilite: ['voir_comptabilite', 'creer_comptabilite', 'modifier_comptabilite'],
      demandes: ['gerer_demandes']
    };
    Object.entries(groupRights).forEach(([group, rights]) => {
      const checkbox = form.querySelector(`input[name="permissions"][value="${group}"]`);
      if (checkbox) {
        const legacyStockRole = group === 'stock' && !granted.includes('approvisionnement') && rights.some(right => granted.includes(right));
        const legacyProcurementRole = group === 'approvisionnement' && !granted.includes('stock') && granted.includes('voir_approvisionnements') && granted.includes('creer_approvisionnements');
        const legacyClientRole = ['voir_clients', 'gerer_clients'].includes(group) && granted.includes('clients');
        checkbox.checked = granted.includes('*') || granted.includes(group) || legacyStockRole || legacyProcurementRole || legacyClientRole;
      }
    });
  }
  if (type === 'product') {
    Promise.all([apiGet('categories'), apiGet('unites_mesure'), fetch('../backend/public/auth.php?action=currencies', {credentials:'include'}).then(readJson)]).then(([categories, units, currencyResponse]) => {
      if (!currencyResponse.success) throw new Error(currencyResponse.message || 'Chargement des monnaies impossible.');
      const fill = (id, items, key, label) => { const select = modal.querySelector(id); items.forEach(item => select.insertAdjacentHTML('beforeend', `<option value="${Number(item[key])}">${escapeHtml(item[label])}</option>`)); };
      fill('#product-category', categories, 'category_id', 'name');
      const unitSelect = modal.querySelector('#product-unit');
      unitSelect.innerHTML = '<option value="">Choisir une unite</option>' + units.map(unit => `<option value="${Number(unit.unite_mesure_id)}">${escapeHtml(unit.name)}${unit.symbole ? ` (${escapeHtml(unit.symbole)})` : ''}</option>`).join('');
      const currencySelect = modal.querySelector('#product-currency');
      currencySelect.innerHTML = '<option value="">Choisir une monnaie</option>' + currencyResponse.data.map(currency => `<option value="${escapeHtml(currency.type_monais)}">${escapeHtml(currency.type_monais)} — ${escapeHtml(currency.description || '')}</option>`).join('');
      if (!currencyResponse.data.length) currencySelect.innerHTML = '<option value="">Aucune monnaie configurée par le super administrateur</option>';
      if (entity) {
        modal.querySelector('#product-category').value = entity.category_id || '';

        currencySelect.value = entity.monais || '';
        unitSelect.value = entity.unite_de_mesure || '';
        modal.querySelectorAll('input[name="quantite_fractionnaire"]').forEach(radio => { radio.checked = Number(radio.value) === Number(entity.quantite_fractionnaire || 0); });
      }
    }).catch(error => showToast(error.message));
  }
  if (type === 'purchase') {
    const supplierSelect = modal.querySelector('#purchase-supplier');
    const supplierSearch = modal.querySelector('#purchase-supplier-search');
    const supplierOptions = modal.querySelector('#purchase-supplier-options');
    const productSearch = modal.querySelector('#purchase-product-search');
    const productOptions = modal.querySelector('#purchase-product-options');
    const productSelect = modal.querySelector('#purchase-product');
    const purchaseBranchId = Number(modal.querySelector('[name="succursale_id"]')?.value || sessionUser?.succursale_id || 0) || null;
    const suppliersRequest = purchaseBranchId
      ? apiGet('fournisseurs', purchaseBranchId)
      : apiGet('succursales').then(branches => {
          const mainBranch = branches.find(branch => Number(branch.est_sucursal_mere) === 1) || branches[0];
          return apiGet('fournisseurs', mainBranch ? Number(mainBranch.succursale_id) : undefined);
        });
    Promise.all([apiGet('produits'), suppliersRequest, apiGet('unites_mesure')]).then(([products, suppliers, units]) => {
        let availableSuppliers = suppliers;
      const normalizeSearch = value => String(value ?? '').normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase().trim();
      const productLabels = new Map();
      const productLabel = row => { const unit = units.find(item => Number(item.unite_mesure_id) === Number(row.unite_de_mesure)); return `${row.name}${row.sku ? ` - ${row.sku}` : ''}${unit ? ` - ${unit.symbole || unit.name}` : ''}${row.monais ? ` - ${row.monais}` : ''}`; };
      const fillSuppliers = (term = '') => {
        const query = normalizeSearch(term);
        const matches = query ? availableSuppliers.filter(row => normalizeSearch(`${row.name} ${row.contact_name || ''} ${row.email || ''} ${row.phone || ''}`).includes(query)) : [];
        supplierOptions.hidden = !query;
        supplierSearch.setAttribute('aria-expanded', String(Boolean(query)));
        supplierOptions.innerHTML = matches.length
          ? matches.map(row => `<button type="button" class="supplier-suggestion" role="option" aria-selected="false" data-supplier-option="${Number(row.fournisseur_id)}"><strong>${escapeHtml(row.name)}</strong><span>${escapeHtml(row.contact_name || row.phone || row.email || 'Fournisseur')}</span></button>`).join('')
          : query ? '<p class="supplier-suggestion-empty">Aucun fournisseur trouvé pour cette succursale.</p>' : '';
      };
      const fillProducts = (term = '') => {
        const query = normalizeSearch(term);
        const matches = products.filter(row => Number(row.is_active ?? 1) === 1 && normalizeSearch(`${row.name} ${row.sku || ''} ${productLabel(row)}`).includes(query));
        productLabels.clear();
        productOptions.innerHTML = matches.map(row => {
          const label = productLabel(row);
          productLabels.set(label, row);
          return `<option value="${escapeHtml(label)}"></option>`;
        }).join('');
      };
      modal.querySelector('[name="succursale_id"]').addEventListener('change', async event => {
        supplierSearch.value = '';
        supplierSelect.value = '';
        try {
          availableSuppliers = await apiGet('fournisseurs', event.target.value);
          fillSuppliers(supplierSearch.value);
        } catch (error) { showToast(error.message); }
      });
      fillSuppliers(supplierSearch.value);
      fillProducts();
      supplierSearch.addEventListener('input', event => {
        supplierSelect.value = '';
        fillSuppliers(event.target.value);
      });
      supplierOptions.addEventListener('click', event => {
        const option = event.target.closest('[data-supplier-option]');
        if (!option) return;
        const selected = availableSuppliers.find(row => Number(row.fournisseur_id) === Number(option.dataset.supplierOption));
        if (!selected) return;
        supplierSearch.value = selected.name;
        supplierSelect.value = String(selected.fournisseur_id);
        supplierOptions.hidden = true;
        supplierSearch.setAttribute('aria-expanded', 'false');
      });
      supplierSearch.addEventListener('keydown', event => {
        if (event.key === 'Escape') {
          supplierOptions.hidden = true;
          supplierSearch.setAttribute('aria-expanded', 'false');
        }
      });
      const syncSelectedPurchaseProduct = event => {
        fillProducts(event.target.value);
        const selected = productLabels.get(event.target.value);
        selectedPerishableProduct = selected || null;
        productSelect.value = selected ? String(selected.produit_id) : '';
        productSelect.dataset.costPrice = selected ? String(Number(selected.cost_price || 0)) : '';
        productSelect.dataset.perishable = selected ? String(Number(selected.est_perisable || 0)) : '0';
        productSelect.dataset.fractional = selected ? String(Number(selected.quantite_fractionnaire || 0)) : '0';
        const selectedUnit = selected ? units.find(item => Number(item.unite_mesure_id) === Number(selected.unite_de_mesure)) : null;
        const quantityField = productSearch.closest('form').elements.namedItem('quantity');
        quantityField.closest('label').firstChild.textContent = selected ? `Quantité (${selectedUnit?.symbole || selectedUnit?.name || 'unité'})` : 'Quantité';
        const fractionalQuantity = Number(selected?.quantite_fractionnaire) === 1;
        quantityField.min = '0.001';
        quantityField.step = 'any';
        if (selected && !fractionalQuantity && !Number.isInteger(Number(quantityField.value))) quantityField.value = '1';
        expirationInput.value = '';
        refreshPerishableFields();
        const useSavedCost = modal.querySelector('#purchase-use-product-cost');
        if (selected && Number(selected.cost_price || 0) === 0 && useSavedCost.checked) {
          useSavedCost.checked = false;
          useSavedCost.dispatchEvent(new Event('change'));
          showToast('Le coût enregistré vaut 0. Saisissez le coût de cette entrée.');
        }
      };
      productSearch.addEventListener('input', syncSelectedPurchaseProduct);
      productSearch.addEventListener('change', syncSelectedPurchaseProduct);
      refreshPerishableFields();
      modal.querySelector('#purchase-use-product-cost').addEventListener('change', event => {
        if (event.target.checked && productSelect.value && Number(productSelect.dataset.costPrice) === 0) {
          event.target.checked = false;
          event.target.dispatchEvent(new Event('change'));
          showToast('Le coût du produit vaut 0. Choisissez un coût d’entrée spécifique.');
        }
      });
    }).catch(error => showToast(error.message));
  }
  if (type === 'category' && entity) form.elements.namedItem('name').value = entity.name || '';
  if (type === 'category' && entity) form.elements.namedItem('description').value = entity.description || '';
  if (type === 'branch' && entity) Object.entries(entity).forEach(([name, value]) => { const field = form.elements.namedItem(name); if (field) { if (field.type === 'checkbox') field.checked = Number(value) === 1; else field.value = value ?? ''; } });
  modal.querySelector('.modal-cancel').addEventListener('click', () => modal.remove());
  form.addEventListener('submit', async event => {
    event.preventDefault();
    const formData = new FormData(form);
    const data = Object.fromEntries(formData);
    if (type === 'purchase') {
      const outgoing = data.movement_type === 'OUT';
      if (outgoing && !String(data.motif_sortie || '').trim()) { showFormError('Indiquez le motif de la sortie de stock.'); return; }
      data.fournisseur_id = outgoing ? null : (data.fournisseur_id || null);
      data.unit_cost_mode = outgoing ? 'NONE' : (modal.querySelector('#purchase-use-product-cost').checked ? 'PRODUCT' : 'CUSTOM');
      if (outgoing) data.unit_cost = 0;
      if (!data.produit_id) { showFormError('Choisissez un produit dans les résultats proposés.'); return; }
      const quantity = Number(data.quantity);
      const fractionalQuantity = modal.querySelector('#purchase-product').dataset.fractional === '1';
      if (!Number.isFinite(quantity) || quantity <= 0) { showFormError('Saisissez une quantité supérieure à zéro.'); return; }
      if (!fractionalQuantity && !Number.isInteger(quantity)) { showFormError('Ce produit est suivi individuellement. Saisissez un nombre entier, sans virgule (ex. 1, 2 ou 3).'); return; }
      const selectedProductIsPerishable = Number(modal.querySelector('#purchase-product').dataset.perishable) === 1;
      if (selectedProductIsPerishable && !outgoing && !data.date_expiration) {
        expirationLabel.hidden = false;
        expirationLabel.style.display = 'flex';
        expirationInput.required = true;
        showFormError('Saisissez la date d’expiration de ce lot.');
        expirationInput.focus();
        return;
      }
      if (!outgoing && modal.querySelector('#purchase-supplier-search').value.trim() && !data.fournisseur_id) { showFormError('Choisissez un fournisseur dans les résultats ou laissez ce champ vide.'); return; }
    }
    if (type === 'role') data.permissions = formData.getAll('permissions');
    if (type === 'user') { data.succursale_id = data.succursale_id || null; data.is_active = form.elements.namedItem('is_active').checked ? 1 : 0; }
    if (type === 'branch') {
      data.est_sucursal_mere = form.elements.namedItem('est_sucursal_mere').checked ? 1 : 0;
      data.partager_produits_mere = form.elements.namedItem('partager_produits_mere').checked ? 1 : 0;
      data.qr_codes_enabled = form.elements.namedItem('qr_codes_enabled').checked ? 1 : 0;
    }
    if (type === 'product') { data.est_perisable = data.est_perisable ? 1 : 0; data.quantite_fractionnaire = Number(data.quantite_fractionnaire || 0); data.category_id = data.category_id || null; delete data.fournisseur_id; data.unite_de_mesure = Number(data.unite_de_mesure); }
    const submitButton = form.querySelector('button[type="submit"], button:not([type])');
    const submitLabel = submitButton?.innerHTML;
    try {
      if (type === 'user' && submitButton) {
        submitButton.disabled = true;
        submitButton.setAttribute('aria-busy', 'true');
        submitButton.innerHTML = `<span class="loading-spinner" aria-hidden="true"></span>${entity ? 'Enregistrement…' : 'Création du compte…'}`;
      }
      const primaryKeys = {client: 'client_id', unit: 'unite_mesure_id', product: 'produit_id', category: 'category_id', branch: 'succursale_id', supplier: 'fournisseur_id', user: 'user_id', role: 'role_id'};
      let endpoint = definition.endpoint;
      if (entity && type === 'user') endpoint = `../backend/public/auth.php?action=update-user&id=${encodeURIComponent(entity[primaryKeys[type]])}`;
      else if (entity && type === 'role') endpoint = `../backend/public/auth.php?action=update-role&id=${encodeURIComponent(entity[primaryKeys[type]])}`;
      else if (entity) endpoint = `${definition.endpoint}&id=${encodeURIComponent(entity[primaryKeys[type]])}`;
      const response = await fetch(endpoint, {method: entity ? 'PATCH' : 'POST', headers: {'Content-Type': 'application/json'}, credentials: 'include', body: JSON.stringify(data)});
      const result = await readJson(response);
      if (!response.ok || !result.success) throw new Error(result.message || 'Enregistrement impossible.');
      formMessage.hidden = true;
      modal.remove();
      showToast(entity ? 'Modifications enregistrées' : 'Enregistrement effectué'); if (type === 'product' || type === 'category' || type === 'unit') loadStock(); if (type === 'unit') refreshUnitManager?.(); if (type === 'role') loadRoleList(); if (type === 'user') loadUserRows(); if (type === 'purchase') loadPurchaseRows(); if (type === 'supplier') loadSupplierRows(); if (type === 'client') loadSimpleRows('clients', 'client-rows', 5, clientRowMarkup, 'Aucun client enregistré.'); if (type === 'branch') loadSimpleRows('succursales', 'branch-rows', 6, branchRowMarkup, 'Aucune succursale enregistrée.');
    } catch (error) { showFormError(error.message); }
    finally {
      const submitButton = form.querySelector('button[type="submit"], button:not([type])');
      if (type === 'user' && submitButton) {
        submitButton.disabled = false;
        submitButton.removeAttribute('aria-busy');
        submitButton.innerHTML = submitLabel;
      }
    }
  });
}
document.querySelectorAll('.nav-item').forEach(item => item.addEventListener('click', () => { navigate(item.dataset.view); document.getElementById('sidebar').classList.remove('open'); }));
async function loadDatasetLibrary() {
  const list = document.getElementById('dataset-library-list');
  const history = document.getElementById('dataset-import-history');
  const references = document.getElementById('dataset-reference-list');
  const detailPanel = document.getElementById('dataset-detail-panel');
  const search = document.getElementById('dataset-search');
  if (!list || !history || !detailPanel) return;
  const sectorLabels = {commerce_general:'Commerce général',pharmacie:'Pharmacie',alimentation_boissons:'Alimentation et boissons',quincaillerie:'Quincaillerie',materiaux_construction:'Matériaux de construction',agriculture:'Agriculture',informatique_electronique:'Informatique et électronique',habillement:'Habillement',transport_logistique:'Transport et logistique',industrie:'Industrie',autres:'Autres secteurs',all:'Tous secteurs'};
  const typeLabels = {category:'Catégorie',unit:'Unité',product:'Produit',supplier:'Fournisseur type',service:'Service',subcategory:'Sous-catégorie',brand:'Marque',product_type:'Type de produit',common:'Information commune'};
  let datasets = [];
  let branchChoices = [];
  try {
    const result = await fetch('../backend/public/datasets.php', {credentials:'include'});
    const payload = await readJson(result);
    if (!result.ok || !payload.success) throw new Error(payload.message || 'Chargement des jeux de données impossible.');
    datasets = payload.data;
    if (sessionUser?.is_company_admin) {
      try { branchChoices = await apiGet('succursales'); }
      catch (error) { console.error('Chargement des succursales pour l’import impossible.', error); }
    }
    const renderList = () => {
      const query = search?.value.trim().toLocaleLowerCase() || '';
      const filtered = datasets.filter(dataset => !query || `${dataset.name} ${dataset.description || ''} ${dataset.categorie}`.toLocaleLowerCase().includes(query));
      list.innerHTML = filtered.length ? filtered.map(dataset => `<article class="stat-card dataset-card"><span class="stat-label">${escapeHtml(sectorLabels[dataset.secteur_activite] || dataset.secteur_activite)} · ${escapeHtml(dataset.categorie)}</span><h3>${escapeHtml(dataset.name)}</h3><p>${escapeHtml(dataset.description || 'Modèle prêt à importer dans votre entreprise.')}</p><small>Version ${Number(dataset.version_number)} · ${Number(dataset.item_count)} ligne(s)</small><button type="button" class="text-button" data-dataset-open="${Number(dataset.jeu_donnees_id)}">Consulter</button></article>`).join('') : '<p class="empty-note">Aucun jeu de données disponible pour votre secteur. Demandez au super-administrateur de publier un jeu compatible avec l’activité de votre entreprise.</p>';
      list.querySelectorAll('[data-dataset-open]').forEach(button => button.addEventListener('click', () => openDataset(Number(button.dataset.datasetOpen))));
    };
    const loadHistory = async () => {
      try {
        const response = await fetch('../backend/public/datasets.php?action=history', {credentials:'include'});
        const data = await readJson(response);
        if (!response.ok || !data.success) throw new Error(data.message || 'Historique indisponible.');
        history.innerHTML = data.data.length ? data.data.map(row => {
          const result = row.resultat || {};
          const imported = Number(result.category || 0) + Number(result.unit || 0) + Number(result.product || 0) + Number(result.supplier || 0);
          return `<tr><td>${escapeHtml(row.dataset_name)}</td><td>v${Number(row.version_number)}</td><td>${escapeHtml(row.branch_name)}</td><td>${escapeHtml(row.user_name)}</td><td>${escapeHtml(dateLabel(row.created_at))}</td><td>${imported + Number(result.reference || 0)} ajouté(s), ${Number(result.duplicates || 0)} doublon(s) ignoré(s)</td></tr>`;
        }).join('') : '<tr><td colspan="6">Aucune importation enregistrée.</td></tr>';
      } catch (error) { history.innerHTML = `<tr><td colspan="6">${escapeHtml(error.message)}</td></tr>`; }
    };
    const loadReferences = async () => {
      try {
        const response = await fetch('../backend/public/datasets.php?action=references', {credentials:'include'});
        const result = await readJson(response);
        if (!response.ok || !result.success) throw new Error(result.message || 'Référentiels importés indisponibles.');
        references.innerHTML = result.data.length ? result.data.map(row => `<tr><td>${escapeHtml(typeLabels[row.reference_type] || row.reference_type)}</td><td>${escapeHtml(row.name)}</td><td>${escapeHtml(row.branch_name)}</td><td>${escapeHtml(row.details?.description || '—')}</td><td>${escapeHtml(dateLabel(row.created_at))}</td></tr>`).join('') : '<tr><td colspan="5">Aucun autre référentiel importé.</td></tr>';
      } catch (error) { references.innerHTML = `<tr><td colspan="5">${escapeHtml(error.message)}</td></tr>`; }
    };
    const openDataset = async (id, versionId = 0) => {
      detailPanel.hidden = false;
      const detail = document.getElementById('dataset-detail');
      detail.innerHTML = '<p>Chargement du jeu de données…</p>';
      try {
        const url = `../backend/public/datasets.php?id=${encodeURIComponent(id)}${versionId ? `&version_id=${encodeURIComponent(versionId)}` : ''}`;
        const response = await fetch(url, {credentials:'include'});
        const result = await readJson(response);
        if (!response.ok || !result.success) throw new Error(result.message || 'Chargement impossible.');
        const dataset = result.data;
        const usableTypes = new Set(Object.keys(typeLabels));
        const items = dataset.items || [];
        detail.innerHTML = `<div class="panel-header"><div><h2>${escapeHtml(dataset.name)}</h2><p class="panel-subtitle">${escapeHtml(sectorLabels[dataset.secteur_activite] || dataset.secteur_activite)} · ${escapeHtml(dataset.categorie)} · ${escapeHtml(dataset.description || '')}</p></div><a class="text-button" href="../backend/public/datasets.php?action=export-xlsx&id=${Number(dataset.jeu_donnees_id)}&version_id=${Number(dataset.selected_version_id)}">Télécharger Excel</a></div><div class="filter-bar"><label>Version<select data-dataset-version>${dataset.versions.map(version => `<option value="${Number(version.jeu_donnees_version_id)}"${Number(version.jeu_donnees_version_id) === Number(dataset.selected_version_id) ? ' selected' : ''}>Version ${Number(version.version_number)} · ${escapeHtml(dateLabel(version.created_at))}</option>`).join('')}</select></label>${sessionUser?.is_company_admin ? `<label>Succursale cible<select data-dataset-branch>${branchChoices.map(branch => `<option value="${Number(branch.succursale_id)}"${Number(branch.succursale_id) === Number(sessionUser.succursale_id) ? ' selected' : ''}>${escapeHtml(branch.name)}</option>`).join('')}</select></label>` : ''}<label><input type="checkbox" data-dataset-select-all checked> Sélectionner les lignes</label></div><div style="overflow:auto"><table class="data-table"><thead><tr><th>Importer</th><th>Type</th><th>Nom</th><th>Référence</th><th>Catégorie</th><th>Unité</th><th>Prix</th></tr></thead><tbody>${items.map((item, index) => `<tr><td><input type="checkbox" data-dataset-item="${index}" checked></td><td>${escapeHtml(typeLabels[item.type] || item.type)}</td><td>${escapeHtml(item.name)}</td><td>${escapeHtml(item.reference || '—')}</td><td>${escapeHtml(item.category || '—')}</td><td>${escapeHtml(item.unit || item.unit_symbol || '—')}</td><td>${escapeHtml(item.sale_price ? `${item.sale_price} ${item.currency || ''}` : '—')}</td></tr>`).join('') || '<tr><td colspan="7">Ce jeu ne contient aucune donnée.</td></tr>'}</tbody></table></div><p class="panel-subtitle">Cochez les lignes à reprendre, puis lancez l’import. Les catégories, unités, produits et fournisseurs alimentent le catalogue; les autres types sont conservés comme référentiels de la succursale. Les doublons existants sont ignorés.</p>${sessionUser?.is_company_admin ? '<div class="filter-bar"><button type="button" class="primary-button" data-dataset-import>Importer les lignes sélectionnées</button></div>' : '<p class="panel-subtitle">L’importation est réservée à l’administrateur de votre entreprise.</p>'}`;
        detail.querySelector('[data-dataset-version]')?.addEventListener('change', event => openDataset(id, Number(event.target.value)));
        detail.querySelector('[data-dataset-select-all]')?.addEventListener('change', event => detail.querySelectorAll('[data-dataset-item]:not(:disabled)').forEach(input => { input.checked = event.target.checked; }));
        detail.querySelector('[data-dataset-import]')?.addEventListener('click', async event => {
          const button = event.currentTarget;
          const selectedItems = [...detail.querySelectorAll('[data-dataset-item]:checked')].map(input => Number(input.dataset.datasetItem));
          if (!selectedItems.length) { showToast('Sélectionnez au moins une ligne importable.'); return; }
          button.disabled = true;
          try {
            const response = await fetch('../backend/public/datasets.php?action=import', {method:'POST',credentials:'include',headers:{'Content-Type':'application/json'},body:JSON.stringify({version_id:Number(dataset.selected_version_id),succursale_id:Number(detail.querySelector('[data-dataset-branch]')?.value || sessionUser.succursale_id || 0),selected_items:selectedItems})});
            const imported = await readJson(response);
            if (!response.ok || !imported.success) throw new Error(imported.message || 'Importation impossible.');
            const counts = imported.data.counts;
            showToast(`Import terminé : ${counts.category} catégorie(s), ${counts.unit} unité(s), ${counts.product} produit(s), ${counts.supplier} fournisseur(s), ${counts.reference} référentiel(s); ${counts.duplicates} doublon(s) ignoré(s).`);
            await Promise.all([loadHistory(), loadReferences()]);
          } catch (error) { showToast(error.message); }
          finally { button.disabled = false; }
        });
      } catch (error) { detail.innerHTML = `<p>${escapeHtml(error.message)}</p>`; }
    };
    renderList();
    search?.addEventListener('input', renderList);
    await Promise.all([loadHistory(), loadReferences()]);
  } catch (error) {
    list.innerHTML = `<p class="empty-note">${escapeHtml(error.message)}</p>`;
  }
}
mobilePrimaryNavigation?.addEventListener('click', event => {
  const item = event.target.closest('.nav-item[data-view]');
  if (item) navigate(item.dataset.view);
});
function openWorkspaceSearch() {
  const backdrop = document.createElement('div');
  backdrop.className = 'workspace-search-backdrop';
  backdrop.innerHTML = '<section class="workspace-search-dialog" role="dialog" aria-modal="true" aria-label="Rechercher dans l’application"><input type="search" placeholder="Rechercher un espace…" aria-label="Rechercher un espace"><div class="workspace-search-results"></div></section>';
  document.body.append(backdrop);
  const input = backdrop.querySelector('input');
  const results = backdrop.querySelector('.workspace-search-results');
  const renderResults = () => {
    const query = input.value.trim().toLocaleLowerCase();
    const matches = [...document.querySelectorAll('.nav-item[data-view]:not([hidden])')]
      .filter(item => !query || item.textContent.trim().toLocaleLowerCase().includes(query));
    results.innerHTML = matches.length
      ? matches.map(item => `<button type="button" data-search-view="${escapeHtml(item.dataset.view)}">${escapeHtml(item.textContent.trim())}</button>`).join('')
      : '<p class="workspace-search-empty">Aucun espace correspondant.</p>';
  };
  renderResults();
  input.addEventListener('input', renderResults);
  input.addEventListener('keydown', event => {
    if (event.key === 'Escape') backdrop.remove();
    if (event.key === 'Enter') results.querySelector('button')?.click();
  });
  results.addEventListener('click', event => {
    const button = event.target.closest('[data-search-view]');
    if (!button) return;
    backdrop.remove();
    navigate(button.dataset.searchView);
  });
  backdrop.addEventListener('click', event => { if (event.target === backdrop) backdrop.remove(); });
  input.focus();
}
document.querySelector('[aria-label="Rechercher"]')?.addEventListener('click', openWorkspaceSearch);
document.querySelector('[aria-label="Notifications"]')?.addEventListener('click', () => {
  const requestsMenuItem = document.querySelector('.nav-item[data-view="requests"]');
  if (requestsMenuItem && !requestsMenuItem.hidden) navigate('requests');
  else showToast('Aucune notification disponible pour votre compte.');
});
document.querySelector('.profile-switch')?.addEventListener('click', () => navigate('settings'));
document.querySelector('[data-logout]')?.addEventListener('click', async event => {
  const button = event.currentTarget;
  if (button.disabled) return;
  button.disabled = true;
  try {
    const response = await fetch('../backend/public/auth.php?action=logout', {method:'POST', credentials:'include'});
    const result = await readJson(response);
    if (!response.ok || !result.success) throw new Error(result.message || 'Déconnexion impossible.');
    sessionStorage.removeItem(accessPeriodBannerSessionKey);
    window.location.replace('login.html');
  } catch (error) {
    button.disabled = false;
    showToast(error.message);
  }
});
async function deleteResource(resource, id, description, onSuccess) {
  if (!window.confirm(`Supprimer ${description} ? Cette action ne peut pas toujours être annulée.`)) return;
  try {
    const response = await fetch(`${apiUrl(resource)}&id=${encodeURIComponent(id)}`, {method:'DELETE', credentials:'include'});
    const result = await readJson(response);
    if (!response.ok || !result.success) throw new Error(result.message || 'Suppression impossible.');
    if (!result.data?.deleted) throw new Error('Aucun élément supprimé. Vérifiez les droits et les références associées.');
    showToast('Élément supprimé.');
    onSuccess();
  } catch (error) { showToast(error.message); }
}
async function fetchReportData(actionName, params = {}) {
  const query = new URLSearchParams({action:actionName, ...params});
  if (activeBranchId && !query.has('succursale_id')) query.set('succursale_id', activeBranchId);
  const response = await fetch(`../backend/public/report-data.php?${query}`, {credentials:'include'});
  const result = await readJson(response);
  if (!response.ok || !result.success) throw new Error(result.message || 'Chargement du rapport impossible.');
  return result.data;
}
function chartLocalDate(date) {
  return `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;
}
function activityChartRange() {
  const filters = reportFilterValues();
  const today = chartLocalDate(new Date());
  const end = filters.to || today;
  const endDate = new Date(`${end}T00:00:00`);
  const startDate = new Date(endDate);
  startDate.setDate(startDate.getDate()-29);
  return {
    from:filters.from || chartLocalDate(startDate),
    to:end,
    search:filters.search
  };
}
function activityChartBuckets(from, to) {
  const start = new Date(`${from}T00:00:00`);
  const end = new Date(`${to}T00:00:00`);
  const monthly = end-start > 62*86400000;
  const buckets = [];
  const cursor = new Date(start);
  if(monthly)cursor.setDate(1);
  while(cursor<=end){
    const key=monthly?chartLocalDate(new Date(cursor.getFullYear(),cursor.getMonth(),1)):chartLocalDate(cursor);
    buckets.push({key,label:monthly?new Intl.DateTimeFormat('fr-FR',{month:'short',year:'2-digit'}).format(cursor):new Intl.DateTimeFormat('fr-FR',{day:'2-digit',month:'2-digit'}).format(cursor)});
    if(monthly)cursor.setMonth(cursor.getMonth()+1);
    else cursor.setDate(cursor.getDate()+1);
  }
  return {buckets,monthly};
}
function renderTrendSeries(target, rows, groupField, valueField, range, valueLabel) {
  if(!rows.length){
    target.innerHTML='<p class="empty-note">Aucune entrée validée trouvée sur cette période.</p>';
    return;
  }
  const {buckets,monthly}=activityChartBuckets(range.from,range.to);
  const series=new Map();
  rows.forEach(row=>{
    const name=String(row[groupField]||'Non précisé').trim();
    const key=String(row.period_date||'').slice(0,10);
    const bucketKey=monthly?key.slice(0,7)+'-01':key;
    const values=series.get(name)||new Map();
    values.set(bucketKey,(values.get(bucketKey)||0)+Number(row[valueField]||0));
    series.set(name,values);
  });
  target.innerHTML=[...series].map(([name,values],seriesIndex)=>{
    const points=buckets.map((bucket,index)=>({x:52+index*(720/Math.max(1,buckets.length-1)),value:values.get(bucket.key)||0,label:bucket.label}));
    const max=Math.max(...points.map(point=>point.value),1);
    const y=value=>180-(value/max)*150;
    const polyline=points.map(point=>`${point.x},${y(point.value)}`).join(' ');
    const grid=[0,1,2,3].map(step=>{
      const value=max*(3-step)/3;
      const lineY=30+step*50;
      return `<line class="activity-chart-gridline" x1="48" y1="${lineY}" x2="780" y2="${lineY}"></line><text class="activity-chart-axis-label" x="43" y="${lineY+4}" text-anchor="end">${escapeHtml(value.toLocaleString('fr-FR',{maximumFractionDigits:1}))}</text>`;
    }).join('');
    const visibleTicks=Math.min(8,points.length);
    const labelStep=Math.max(1,Math.ceil(points.length/visibleTicks));
    const labels=points.map((point,index)=>index%labelStep===0||index===points.length-1?`<text class="activity-chart-axis-label" x="${point.x}" y="211" text-anchor="middle">${escapeHtml(point.label)}</text>`:'').join('');
    const circles=points.map(point=>`<circle class="activity-chart-point" cx="${point.x}" cy="${y(point.value)}" r="3"><title>${escapeHtml(point.label)} : ${escapeHtml(valueLabel(point.value))}</title></circle>`).join('');
    return `<div class="activity-chart-series"><h4>${escapeHtml(name)}</h4><svg class="activity-chart-svg" viewBox="0 0 800 230" role="img" aria-label="${escapeHtml(name)} au fil du temps">${grid}<polyline class="activity-chart-line" points="${polyline}"></polyline>${circles}${labels}</svg></div>`;
  }).join('');
}
async function loadProcurementTrends() {
  const target=document.getElementById('procurement-trends-chart');
  if(!target)return;
  const requestId=++procurementChartRequest;
  const range=activityChartRange();
  target.innerHTML='<p class="empty-note">Chargement des tendances…</p>';
  try{
    const rows=await fetchReportData('procurement-trends',{date_debut:range.from,date_fin:range.to,recherche:range.search});
    if(requestId!==procurementChartRequest||!target.isConnected)return;
    const {buckets,monthly}=activityChartBuckets(range.from,range.to);
    const subtitle=target.closest('.activity-chart-panel')?.querySelector('.panel-subtitle');
    if(subtitle)subtitle.textContent=`Entrées validées · ${formatReportDate(range.from)} – ${formatReportDate(range.to)} · ${monthly?'tendances mensuelles':'tendances quotidiennes'} · valeurs séparées par unité et monnaie`;
    target.innerHTML='<div class="activity-chart-grid"><section><h3>Quantités reçues par unité</h3><div data-procurement-quantity-trend></div></section><section><h3>Montants par monnaie</h3><div data-procurement-amount-trend></div></section></div>';
    renderTrendSeries(target.querySelector('[data-procurement-quantity-trend]'),rows,'unit_name','quantity',range,value=>`${value.toLocaleString('fr-FR')} unités`);
    renderTrendSeries(target.querySelector('[data-procurement-amount-trend]'),rows,'monais','amount',range,(value)=>moneyLabel(value));
  }catch(error){
    if(requestId===procurementChartRequest&&target.isConnected)target.innerHTML=`<p class="empty-note">${escapeHtml(error.message)}</p>`;
  }
}
async function loadSalesTopProducts() {
  const target=document.getElementById('sales-top-products-chart');
  if(!target)return;
  const requestId=++salesChartRequest;
  const range=activityChartRange();
  target.innerHTML='<p class="empty-note">Chargement du classement…</p>';
  try{
    const rows=await fetchReportData('sales-top-products',{date_debut:range.from,date_fin:range.to,recherche:range.search});
    if(requestId!==salesChartRequest||!target.isConnected)return;
    const subtitle=target.closest('.activity-chart-panel')?.querySelector('.panel-subtitle');
    if(subtitle)subtitle.textContent=`Quantités vendues · ${formatReportDate(range.from)} – ${formatReportDate(range.to)} · ${rows.length?`Top ${rows.length} produits`:'aucun produit vendu'}`;
    if(!rows.length){target.innerHTML='<p class="empty-note">Aucune vente de produit trouvée sur cette période.</p>';return;}
    const max=Math.max(...rows.map(row=>Number(row.quantity||0)),1);
    const ranking=rows.map((row,index)=>{
      const quantity=Number(row.quantity||0);
      const ratio=quantity/max;
      const level=ratio>=0.75?'high':ratio>=0.4?'medium':'low';
      const levelLabel=level==='high'?'Ventes élevées':level==='medium'?'Ventes moyennes':'Ventes faibles';
      const width=Math.max(2,ratio*100);
      const name=String(row.product_name||'Produit');
      const unit=String(row.unit_name||'');
      return `<div class="sales-product-row"><span class="sales-product-name" title="${escapeHtml(name)}">${index+1}. ${escapeHtml(name)}</span><div class="sales-product-track" role="img" aria-label="${levelLabel} : ${Math.round(ratio*100)} % du produit le plus vendu"><i class="sales-product-bar sales-product-bar--${level}" style="width:${width}%"></i></div><strong>${quantity.toLocaleString('fr-FR')} ${escapeHtml(unit)}</strong></div>`;
    }).join('');
    target.innerHTML=`<div class="sales-product-legend" aria-label="Niveaux relatifs au produit le plus vendu"><span class="sales-product-legend-item sales-product-legend-item--high">Élevées : 75 % et plus</span><span class="sales-product-legend-item sales-product-legend-item--medium">Moyennes : 40 à 74 %</span><span class="sales-product-legend-item sales-product-legend-item--low">Faibles : moins de 40 %</span></div><div class="sales-product-ranking">${ranking}</div>`;
  }catch(error){
    if(requestId===salesChartRequest&&target.isConnected)target.innerHTML=`<p class="empty-note">${escapeHtml(error.message)}</p>`;
  }
}
async function fetchReportPage(actionName, page, params = {}, perPage = PAGE_SIZE) {
  const query = new URLSearchParams({action:actionName, ...params, page:String(page), per_page:String(perPage)});
  if (activeBranchId) query.set('succursale_id', activeBranchId);
  const response = await fetch(`../backend/public/report-data.php?${query}`, {credentials:'include'});
  const result = await readJson(response);
  if (!response.ok || !result.success) throw new Error(result.message || 'Chargement impossible.');
  return {rows:result.data || [], summary:result.summary || [], pagination:result.pagination || {page, per_page:perPage, total:(result.data || []).length, pages:1}};
}
async function fetchAllReportRows(actionName, params = {}) {
  let page = 1;
  let result = await fetchReportPage(actionName, page, params, 100);
  const rows = [...result.rows];
  while (page < result.pagination.pages) {
    result = await fetchReportPage(actionName, ++page, params, 100);
    rows.push(...result.rows);
  }
  return rows;
}
function movementReportMarkup(report, from, to) {
  const period = from || to ? `du ${formatReportDate(from) || 'début'} au ${formatReportDate(to) || 'fin'}` : 'toutes périodes';
  const sections = report.products.map(product => {
    const rows = report.movements.filter(row => Number(row.produit_id) === Number(product.produit_id));
    const perishable = Number(product.est_perisable) === 1;
    const headers = ['Date', 'Référence', 'Origine / Motif', 'Quantité entrée'];
    if (perishable) headers.push('Lot', 'Date expiration');
    headers.push('Quantité sortie', 'Solde', 'P.U', 'P.T', 'Observation');
    const totals = {entries:{quantity:0, amount:0}, exits:{quantity:0, amount:0}};
    const body = rows.map(row => {
      const unit = row.unit_symbol || row.unit_name || '';
      const quantity = Number(row.quantity_moved);
      const adjustment = row.movement_type === 'AJUSTEMENT';
      const entry = row.movement_type === 'ENTREE' || (adjustment && Number(row.quantity_after) > Number(row.quantity_before));
      const exit = row.movement_type === 'SORTIE' || (adjustment && Number(row.quantity_after) < Number(row.quantity_before));
      const cost = Number(row.unit_cost || 0);
      const amount = cost * quantity;
      if (entry) { totals.entries.quantity += quantity; totals.entries.amount += amount; }
      if (exit) { totals.exits.quantity += quantity; totals.exits.amount += amount; }
      const cells = [dateLabel(row.movement_date), row.reference_label || '—', row.origin_motif || '—', entry ? `${quantity} ${unit}`.trim() : '—'];
      if (perishable) cells.push(row.lot_label || '—', row.expiration_dates || '—');
      cells.push(exit ? `${quantity} ${unit}`.trim() : '—', `${Number(row.quantity_after)} ${unit}`.trim(), moneyCurrencyLabel(cost, row.monais), moneyCurrencyLabel(amount, row.monais), row.observation || '—');
      return `<tr>${cells.map(value => `<td>${escapeHtml(value)}</td>`).join('')}</tr>`;
    }).join('');
    const unit = product.unit_symbol || product.unit_name || '';
    const totalsMarkup = `<h2>Totaux — ${escapeHtml(product.name)}</h2><table class="report-table" data-skip-report-totals="true"><thead><tr><th>Type</th><th>Quantité totale</th><th>Valeur au coût d’achat</th></tr></thead><tbody><tr><td>Entrées</td><td>${totals.entries.quantity.toLocaleString('fr-FR')} ${escapeHtml(unit)}</td><td>${escapeHtml(moneyCurrencyLabel(totals.entries.amount, product.monais))}</td></tr><tr><td>Sorties</td><td>${totals.exits.quantity.toLocaleString('fr-FR')} ${escapeHtml(unit)}</td><td>${escapeHtml(moneyCurrencyLabel(totals.exits.amount, product.monais))}</td></tr></tbody></table>`;
    return `<h2>${escapeHtml(product.name)} (${escapeHtml(product.sku)}) — ${escapeHtml(period)}</h2><div style="overflow:auto"><table class="report-table" data-skip-report-totals="true"><thead><tr>${headers.map(header => `<th>${escapeHtml(header)}</th>`).join('')}</tr></thead><tbody>${body || `<tr><td colspan="${headers.length}">Aucun mouvement pour cette période.</td></tr>`}</tbody></table></div>${totalsMarkup}`;
  }).join('');
  return {period, content: sections};
}
async function openStockMovementsReport() {
  const modal = document.createElement('div');
  modal.className = 'entity-modal';
  modal.innerHTML = `<section class="entity-dialog movement-report-dialog"><div class="unit-manager-heading"><div><span class="kicker">RAPPORT DE STOCK</span><h2>Fiche de stock</h2><p>Choisissez un ou plusieurs produits et la période à analyser.</p></div><button type="button" class="modal-cancel" data-movement-close aria-label="Fermer">×</button></div><div class="movement-report-filters"><label>Date de début<input type="date" data-movement-from></label><label>Date de fin<input type="date" data-movement-to></label></div><label class="movement-product-search">Rechercher un produit<input type="search" data-movement-search placeholder="Nom ou référence"></label><div class="movement-product-list" data-movement-products><p>Chargement des produits…</p></div><div class="movement-report-actions"><button type="button" class="modal-cancel" data-movement-select-visible>Sélectionner les produits affichés</button><button type="button" class="modal-submit" data-movement-generate>Afficher la fiche</button></div><div data-movement-output hidden></div></section>`;
  document.body.appendChild(modal);
  modal.querySelector('[data-movement-generate]').textContent = 'Afficher fiche de stock';
  let latestReport = null;
  let latestTitle = '';
  const productsList = modal.querySelector('[data-movement-products]');
  const close = () => modal.remove();
  modal.querySelector('[data-movement-close]').addEventListener('click', close);
  modal.addEventListener('click', event => { if (event.target === modal) close(); });
  try {
    let products = [];
    const selectedProductIds = new Set();
    const renderProducts = () => {
      const term = modal.querySelector('[data-movement-search]').value.trim().toLocaleLowerCase('fr');
      const matches = products.filter(product => `${product.name} ${product.sku}`.toLocaleLowerCase('fr').includes(term));
      productsList.innerHTML = matches.length ? matches.map(product => {
        const label = `${product.name} — ${product.sku}${product.unit_symbol || product.unit_name ? ` (${product.unit_symbol || product.unit_name})` : ''}`;
        return `<label class="movement-product-option"><input type="checkbox" value="${Number(product.produit_id)}" ${selectedProductIds.has(String(product.produit_id)) ? 'checked' : ''}><span>${escapeHtml(label)}</span></label>`;
      }).join('') : '<p>Aucun produit trouvé.</p>';
    };
    const loadMovementProducts = async page => {
      const result = await fetchReportPage('stock-movements-products', page);
      products = result.rows;
      renderProducts();
      showPagination(productsList, 'movement-products', result.pagination, loadMovementProducts);
    };
    await loadMovementProducts(1);
    modal.querySelector('[data-movement-search]').addEventListener('input', renderProducts);
    productsList.addEventListener('change', event => {
      if (event.target.matches('input[type="checkbox"]')) {
        if (event.target.checked) selectedProductIds.add(event.target.value);
        else selectedProductIds.delete(event.target.value);
      }
    });
    modal.querySelector('[data-movement-select-visible]').addEventListener('click', () => {
      productsList.querySelectorAll('input[type="checkbox"]').forEach(input => { input.checked = true; selectedProductIds.add(input.value); });
    });
    modal.querySelector('[data-movement-generate]').addEventListener('click', async () => {
      const productIds = [...selectedProductIds];
      if (!productIds.length) { showToast('Sélectionnez au moins un produit.'); return; }
      const from = modal.querySelector('[data-movement-from]').value;
      const to = modal.querySelector('[data-movement-to]').value;
      if (from && to && from > to) { showToast('La date de début doit précéder la date de fin.'); return; }
      const params = {produits:productIds.join(','), date_debut:from, date_fin:to};
      const branch = document.getElementById('stock-branch')?.value;
      if (branch) params.succursale_id = branch;
      const button = modal.querySelector('[data-movement-generate]');
      button.disabled = true;
      try {
        latestReport = await fetchReportData('stock-movements-report', params);
        const rendered = movementReportMarkup(latestReport, from, to);
        latestTitle = latestReport.products.length === 1 ? `Fiche de stock — ${latestReport.products[0].name}` : 'Fiche de stock — plusieurs produits';
        const output = modal.querySelector('[data-movement-output]');
        output.hidden = false;
        output.innerHTML = `<div class="movement-report-result"><p><strong>Période :</strong> ${escapeHtml(rendered.period)} · <strong>Opérations :</strong> ${latestReport.totals.operations}</p>${rendered.content}<div class="movement-report-actions"><button type="button" class="modal-cancel" data-movement-export>Exporter vers Excel</button><button type="button" class="modal-cancel" data-movement-print>Imprimer</button><button type="button" class="modal-submit" data-movement-pdf>Exporter en PDF</button></div></div>`;
        removeBranchColumns(output);
        addReportTableTotals(output);
      } catch (error) { showToast(error.message); }
      finally { button.disabled = false; }
    });
    modal.addEventListener('click', event => {
      if (!latestReport) return;
      if (event.target.closest('[data-movement-print],[data-movement-pdf]')) {
        const printWindow = window.open('', '_blank');
        if (!printWindow) { showToast('Autorisez les fenêtres contextuelles pour imprimer le rapport.'); return; }
        const printable = modal.querySelector('.movement-report-result').cloneNode(true);
        printable.querySelectorAll('.movement-report-actions').forEach(actions => actions.remove());
        const content = printable.innerHTML;
        printReportInWindow(printWindow, latestTitle, content, `Période : ${modal.querySelector('[data-movement-from]').value || 'début'} au ${modal.querySelector('[data-movement-to]').value || 'fin'}`, 'landscape');
      }
      if (event.target.closest('[data-movement-export]')) {
        const lines = [[latestTitle], [`Période : ${modal.querySelector('[data-movement-from]').value || 'début'} au ${modal.querySelector('[data-movement-to]').value || 'fin'}`], []];
        latestReport.products.forEach(product => {
          lines.push([`${product.name} (${product.sku})`]);
          const headers = ['Date', 'Référence', 'Origine / Motif', 'Quantité entrée'];
          if (Number(product.est_perisable) === 1) headers.push('Lot', 'Date expiration');
          headers.push('Quantité sortie', 'Solde', 'P.U', 'P.T', 'Observation');
          lines.push(headers);
          const totals = {entries:{quantity:0, amounts:new Map()}, exits:{quantity:0, amounts:new Map()}};
          latestReport.movements.filter(row => Number(row.produit_id) === Number(product.produit_id)).forEach(row => {
            const unit = row.unit_symbol || row.unit_name || '';
            const quantity = Number(row.quantity_moved);
            const adjustment = row.movement_type === 'AJUSTEMENT';
            const entry = row.movement_type === 'ENTREE' || (adjustment && Number(row.quantity_after) > Number(row.quantity_before));
            const exit = row.movement_type === 'SORTIE' || (adjustment && Number(row.quantity_after) < Number(row.quantity_before));
            const cost = Number(row.unit_cost || 0);
            const currency = String(row.monais || product.monais || '');
            if (entry) {
              totals.entries.quantity += quantity;
              totals.entries.amounts.set(currency, (totals.entries.amounts.get(currency) || 0) + cost * quantity);
            }
            if (exit) {
              totals.exits.quantity += quantity;
              totals.exits.amounts.set(currency, (totals.exits.amounts.get(currency) || 0) + cost * quantity);
            }
            const values = [dateLabel(row.movement_date), row.reference_label || '—', row.origin_motif || '—', entry ? `${quantity} ${unit}`.trim() : '—'];
            if (Number(product.est_perisable) === 1) values.push(row.lot_label || '—', row.expiration_dates || '—');
            values.push(exit ? `${quantity} ${unit}`.trim() : '—', `${Number(row.quantity_after)} ${unit}`.trim(), moneyCurrencyLabel(cost, row.monais), moneyCurrencyLabel(cost * quantity, row.monais), row.observation || '—');
            lines.push(values);
          });
          const unit = product.unit_symbol || product.unit_name || '';
          const amountsLabel = amounts => [...amounts].map(([currency, amount]) => moneyCurrencyLabel(amount, currency)).join(' / ') || moneyCurrencyLabel(0, product.monais);
          const entryTotal = Array(headers.length).fill('');
          entryTotal[0] = 'TOTAL ENTRÉES';
          entryTotal[3] = `${totals.entries.quantity.toLocaleString('fr-FR')} ${unit}`.trim();
          entryTotal[headers.indexOf('P.T')] = amountsLabel(totals.entries.amounts);
          lines.push(entryTotal);
          const exitTotal = Array(headers.length).fill('');
          exitTotal[0] = 'TOTAL SORTIES';
          exitTotal[headers.indexOf('Quantité sortie')] = `${totals.exits.quantity.toLocaleString('fr-FR')} ${unit}`.trim();
          exitTotal[headers.indexOf('P.T')] = amountsLabel(totals.exits.amounts);
          lines.push(exitTotal);
          lines.push([]);
        });
        const csv = lines.map(line => line.map(value => `"${String(value ?? '').replace(/"/g, '""')}"`).join(';')).join('\r\n');
        const link = document.createElement('a'); link.href = URL.createObjectURL(new Blob(['\ufeff', csv], {type:'text/csv;charset=utf-8'})); link.download = 'fiche-mouvements-stock.csv'; link.click(); setTimeout(() => URL.revokeObjectURL(link.href), 1000);
      }
    });
  } catch (error) {
    productsList.innerHTML = `<p>${escapeHtml(error.message)}</p>`;
  }
}
function printReportInWindow(printWindow, title, content, note = '', orientation = 'portrait', centerContent = false) {
  const reportFragment = document.createElement('div');
  reportFragment.innerHTML = content;
  removeBranchColumns(reportFragment);
  addReportTableTotals(reportFragment);
  content = reportFragment.innerHTML;
  let printStarted = false;
  const startPrinting = async () => {
    if (printStarted || printWindow.closed) return;
    printStarted = true;
    const qrPlaceholders = [...printWindow.document.querySelectorAll('[data-document-qr]')];
    let qrCodeModule = null;
    if (qrPlaceholders.length) {
      try {
        qrCodeModulePromise ||= import('./build/qrCode.js?v=20261112-invoice-qr-fix');
        qrCodeModule = await qrCodeModulePromise;
      } catch (error) {
        console.error('Chargement du générateur QR impossible.', error);
        showToast('Le code QR ne peut pas être généré. Vérifiez le chargement du module QR puis réessayez.');
      }
    }
    for (const placeholder of qrPlaceholders) {
      if (!qrCodeModule) {
        placeholder.textContent = 'QR indisponible';
        continue;
      }
      let payload = {};
      try { payload = JSON.parse(placeholder.dataset.qrPayload || '{}'); } catch {}
      if (Number(placeholder.dataset.invoiceQr) > 0) {
        payload.payment_url = invoicePaymentUrl(Number(placeholder.dataset.invoiceQr));
      }
      const image = printWindow.document.createElement('img');
      try {
        const qrValue = Number(placeholder.dataset.invoiceQr) > 0
          ? payload.payment_url
          : JSON.stringify(payload, null, 2);
        image.src = await qrCodeModule.toDataUrl(qrValue);
        await image.decode();
      } catch {
        placeholder.textContent = 'QR impossible à générer pour cette pièce';
        continue;
      }
      image.alt = Number(placeholder.dataset.invoiceQr) > 0
        ? 'QR pour ouvrir le paiement de la facture'
        : 'QR contenant les informations de la pièce';
      const label = printWindow.document.createElement('span');
      label.textContent = Number(placeholder.dataset.invoiceQr) > 0
        ? 'Scanner pour payer cette facture'
        : 'Informations de la pièce';
      placeholder.replaceChildren(image, label);
    }
    const images = [...printWindow.document.images];
    await Promise.all(images.map(image => image.complete ? Promise.resolve() : new Promise(resolve => {
      image.addEventListener('load', resolve, {once:true});
      image.addEventListener('error', resolve, {once:true});
      window.setTimeout(resolve, 3000);
    })));
    if (printWindow.closed) return;
    const printButton = printWindow.document.querySelector('[data-start-print]');
    const paperSelect = printWindow.document.getElementById('print-paper-select');
    if (!printButton || !paperSelect) {
      showToast('Le choix du format d’impression est indisponible. Fermez cette fenêtre et réessayez.');
      return;
    }
    printButton.textContent = 'Imprimer';
    const customSize = printWindow.document.querySelector('[data-print-custom-size]');
    const customWidth = printWindow.document.querySelector('[data-print-custom-width]');
    const customHeight = printWindow.document.querySelector('[data-print-custom-height]');
    if (!customSize || !customWidth || !customHeight) {
      showToast('Le choix des dimensions personnalisées est indisponible. Fermez cette fenêtre et réessayez.');
      return;
    }
    const syncPrintChoice = () => {
      const isCustom = paperSelect.value === 'custom';
      customSize.hidden = !isCustom;
      customWidth.required = isCustom;
      customHeight.required = isCustom;
      const dimensionsValid = !isCustom || [customWidth, customHeight].every(input =>
        Number.isFinite(input.valueAsNumber) && input.valueAsNumber >= 10 && input.valueAsNumber <= 2000);
      printButton.disabled = !supportedPrintFormats.has(paperSelect.value) || !dimensionsValid;
    };
    paperSelect.addEventListener('change', syncPrintChoice);
    customWidth.addEventListener('input', syncPrintChoice);
    customHeight.addEventListener('input', syncPrintChoice);
    syncPrintChoice();
    printButton.addEventListener('click', () => {
      const format = availablePrintFormats.find(option => option.value === paperSelect.value);
      if (!format) {
        showToast('Sélectionnez un format d’imprimante pris en charge.');
        return;
      }
      const width = format.value === 'custom' ? customWidth.valueAsNumber : format.width;
      const height = format.value === 'custom' ? customHeight.valueAsNumber : format.height;
      if (format.value === 'custom' && ![width, height].every(value => Number.isFinite(value) && value >= 10 && value <= 2000)) {
        showToast('Saisissez une largeur et une hauteur entre 10 et 2000 mm.');
        return;
      }
      const {body, head} = printWindow.document;
      body.removeAttribute('data-print-paper');
      let paperRules = printWindow.document.getElementById('selected-paper-rules');
      if (paperRules) paperRules.remove();
      const saleInvoices = [...printWindow.document.querySelectorAll('.sale-invoice-pair .sale-invoice')];
      saleInvoices.forEach(invoice => {
        invoice.style.removeProperty('width');
        invoice.style.removeProperty('transform');
        invoice.style.removeProperty('transform-origin');
      });
      if (format.value !== 'a4') {
        body.dataset.printPaper = format.value;
        paperRules = printWindow.document.createElement('style');
        paperRules.id = 'selected-paper-rules';
        paperRules.textContent = thermalPrintRules(width, height);
        head.append(paperRules);
      } else {
        saleInvoices.forEach(invoice => {
          const availableHeight = invoice.clientHeight;
          const contentHeight = invoice.scrollHeight;
          if (availableHeight > 0 && contentHeight > availableHeight) {
            const scale = availableHeight / contentHeight;
            invoice.style.width = `${100 / scale}%`;
            invoice.style.transform = `scale(${scale})`;
            invoice.style.transformOrigin = 'top left';
          }
        });
      }
      printWindow.focus();
      printWindow.setTimeout(() => {
        if (!printWindow.closed) printWindow.print();
      }, 300);
    });
  };
  // L’écouteur doit être installé avant document.close(), qui peut déclencher load immédiatement.
  printWindow.addEventListener('load', startPrinting, {once:true});
  printWindow.document.open();
  let documentHtml = reportDocument(title, content, note, orientation);
  documentHtml = documentHtml.replace('</style></head>', '.print-controls{flex-wrap:wrap}.print-custom-size{display:flex;gap:8px}.print-custom-size label{display:grid;gap:3px;font-size:11px}.print-custom-size input{width:110px;border:1px solid #cbd5e1;border-radius:5px;padding:9px 12px;font:inherit}.print-controls [hidden]{display:none!important}</style></head>');
  documentHtml = documentHtml.replace('</select><button type="button" data-start-print', '</select><div class="print-custom-size" data-print-custom-size hidden><label>Largeur (mm)<input type="number" min="10" max="2000" step="0.1" data-print-custom-width></label><label>Hauteur (mm)<input type="number" min="10" max="2000" step="0.1" data-print-custom-height></label></div><button type="button" data-start-print');
  documentHtml = documentHtml.replace('</style>', '@media print{.print-controls{display:none!important}main{width:100%;max-width:100%;overflow:visible}.report-table,.data-table{width:100%;max-width:100%;table-layout:fixed;break-inside:auto;page-break-inside:auto}thead{display:table-header-group}tfoot{display:table-footer-group}tr{break-inside:avoid;page-break-inside:avoid}th,td{overflow-wrap:anywhere;vertical-align:top}h1,h2,h3{break-after:avoid;page-break-after:avoid}.stat-card,.signature-row,.report-note{break-inside:avoid;page-break-inside:avoid}.sale-invoice-qr{display:flex;align-items:center;gap:10px;margin:8px 0;font-size:9px}.sale-invoice-qr img{width:72px;height:72px}img{max-width:100%;height:auto}}</style>');
  documentHtml = documentHtml.replace('</style>', '@media print{.document-qr{display:flex;align-items:center;justify-content:center;gap:6px;margin:7px 0;font-size:8px;text-align:center;overflow-wrap:anywhere;break-inside:avoid;page-break-inside:avoid}.document-qr img{display:block;width:64px;height:64px;flex:0 0 64px}.cash-receipt-card .document-qr{gap:2px;margin:2px 0}.cash-receipt-card .document-qr img{width:34px;height:34px;flex-basis:34px}.cash-receipt-card .document-qr span{display:none}}</style>');
  if (content.includes('cash-receipt-sheet')) {
    documentHtml = documentHtml.replace('<body>', '<body class="cash-receipt-print">');
  }
  if (centerContent) documentHtml = documentHtml.replace('</style>', 'header{flex-direction:column;align-items:center;text-align:center}header>div,.report-meta{width:100%;text-align:center}main{text-align:center}main h2{margin-left:auto;margin-right:auto}</style>');
  documentHtml = documentHtml.replace('</style>', '@media print{.report-table th,.data-table th,.report-total-row td{print-color-adjust:exact;-webkit-print-color-adjust:exact}}</style>');
  if (content.includes('sale-invoice')) {
    documentHtml = documentHtml.replace('<body>', '<body class="sale-invoice-print">');
    if (content.includes('sale-invoice-pair')) {
      documentHtml = documentHtml.replace('<body class="sale-invoice-print">', '<body class="sale-invoice-print sale-invoice-batch-print">');
    }
    documentHtml = documentHtml.replace('</style>', `
      body.sale-invoice-print>header,body.sale-invoice-print>.report-company-footer{display:none}
      body.sale-invoice-print>main{margin:0}
      .sale-invoice{color:#1d2926;font:12px Arial,sans-serif}
      .sale-invoice-pair{height:273mm;display:grid;grid-template-rows:repeat(2,minmax(0,1fr));break-after:page;page-break-after:always;break-inside:avoid;page-break-inside:avoid;overflow:hidden}
      .sale-invoice-pair:last-child{break-after:auto;page-break-after:auto}
      .sale-invoice-pair>.sale-invoice{min-height:0;overflow:hidden;break-inside:avoid;page-break-inside:avoid}
      .sale-invoice-header{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:20px;margin:0;padding:0 0 15px;border-bottom:3px solid #3c70c7;text-align:left}
      .sale-invoice--payment .sale-invoice-header{border-color:#198754}
      .sale-invoice--sale-receipt .sale-invoice-header{border-color:#7960a8}
      .sale-invoice-header>div{width:auto}
      .sale-invoice-company{display:flex;align-items:center;gap:14px;min-width:0;text-align:left}
      .sale-invoice-company .report-company-logo{position:static;width:78px;height:78px;flex:0 0 78px;object-fit:contain}
      .sale-invoice-company-copy{min-width:0}
      .sale-invoice-company-copy h2{margin:0 0 5px;color:#1d2926;font-size:20px}
      .sale-invoice-company-copy p{margin:3px 0;color:#53635d;font-size:10px}
      .sale-invoice-heading{text-align:right}
      .sale-invoice-heading h1{margin:0;color:#2148ae;font-size:27px;letter-spacing:1px}
      .sale-invoice--payment .sale-invoice-heading h1{color:#147c70}
      .sale-invoice--sale-receipt .sale-invoice-heading h1{color:#7960a8}
      .sale-invoice-number{margin:5px 0;color:#53635d;font-size:11px}
      .sale-invoice-status{display:inline-block;padding:5px 9px;border-radius:4px;background:#fce8ec;color:#a63246;font-size:9px;font-weight:bold;text-transform:uppercase}
      .sale-invoice-meta{display:grid;grid-template-columns:1.2fr 1fr;gap:12px;margin:17px 0}
      .sale-invoice-meta-card{min-height:78px;padding:12px 14px;border:1px solid #e0e6ef;border-radius:0;background:#f4f6f8}
      .sale-invoice-meta-card:nth-child(2){background:#edf5fc}
      .sale-invoice--payment .sale-invoice-meta-card:nth-child(2){background:#effbf6}
      .sale-invoice--sale-receipt .sale-invoice-meta-card:nth-child(2){background:#f5f1fb}
      .sale-invoice-meta-card h3{margin:0 0 9px;color:#2148ae;font-size:11px;text-transform:uppercase;letter-spacing:.4px}
      .sale-invoice--payment .sale-invoice-meta-card h3{color:#147c70}
      .sale-invoice--sale-receipt .sale-invoice-meta-card h3{color:#7960a8}
      .sale-invoice-meta-card p{margin:4px 0;color:#53635d;font-size:10px}
      .sale-invoice-meta-card strong{color:#1d2926}
      .sale-invoice-table-title{margin-top:16px;padding:8px 10px;background:#e5eeff;color:#2148ae;font-size:10px;font-weight:bold;text-transform:uppercase}
      .sale-invoice--payment .sale-invoice-table-title{background:#e7f5ee;color:#147c70}
      .sale-invoice--sale-receipt .sale-invoice-table-title{background:#efe9f8;color:#66518f}
      .sale-invoice-table{width:100%;margin:0;border-collapse:collapse}
      .sale-invoice-table th{padding:9px 8px;border:0;background:#2148ae;color:#fff;font-size:9px;text-align:left;text-transform:uppercase}
      .sale-invoice--payment .sale-invoice-table th{background:#198754}
      .sale-invoice--sale-receipt .sale-invoice-table th{background:#7960a8}
      .sale-invoice-table td{padding:9px 8px;border:0;border-bottom:1px solid #e6ebe7;font-size:10px;vertical-align:top}
      .sale-invoice-table tbody tr:nth-child(even) td{background:#fcf8fa}
      .sale-invoice-table td small{display:block;margin-top:3px;color:#73807b;font-size:8px}
      .sale-invoice-table td:nth-child(3),.sale-invoice-table td:nth-child(n+4){text-align:right;white-space:nowrap}
      .sale-invoice-section-title{margin:14px 0 5px;color:#2148ae;font-size:11px;text-transform:uppercase}
      .sale-invoice--payment .sale-invoice-section-title{color:#147c70}
      .sale-invoice--sale-receipt .sale-invoice-section-title{color:#7960a8}
      .sale-invoice-summary{display:flex;justify-content:flex-end;margin:15px 0}
      .sale-invoice-totals{width:min(350px,100%);border:0;border-radius:0;overflow:hidden}
      .sale-invoice-total{display:flex;justify-content:space-between;gap:12px;padding:8px 11px;border-bottom:1px solid #e6ebe7;color:#53635d;font-size:10px}
      .sale-invoice-total:last-child{border-bottom:0}
      .sale-invoice-total strong{color:#1d2926}
      .sale-invoice-total--amount{background:#2148ae;color:#fff;font-size:13px}
      .sale-invoice-total--amount strong{color:#fff}
      .sale-invoice--payment .sale-invoice-total--amount{background:#198754}
      .sale-invoice--sale-receipt .sale-invoice-total--amount{background:#7960a8}
      .sale-invoice-total--paid{background:#effbf6;color:#147c70}
      .sale-invoice-total--paid strong{color:#147c70}
      .sale-invoice-total--due{background:#fff1f3;color:#a63246;font-size:12px}
      .sale-invoice-total--due strong{color:#a63246}
      .sale-invoice-signature{display:flex;justify-content:flex-end;margin-top:25px}
      .sale-invoice-signature>div{width:210px;min-height:64px;border-top:1px solid #9aa9a1;padding-top:6px;color:#53635d;font-size:9px;text-align:center}
      .sale-invoice-signature img{display:block;width:105px;height:58px;margin:3px auto 0;object-fit:contain}
      .sale-invoice-generated{margin-top:16px;padding-top:8px;border-top:1px solid #dce5df;color:#73807b;font-size:8px;text-align:center}
      .sale-invoice-received{margin:14px 0;padding:11px 13px;background:#2148ae;color:#fff;text-align:right;font-size:13px;font-weight:bold}
      .sale-invoice-received strong{margin-left:12px;font-weight:400}
      .sale-payment-confirmation{margin:14px 0;padding:14px;border:2px solid #42a77b;border-radius:5px;background:#ddf8e9;color:#176b4d;text-align:center}
      .sale-payment-confirmation h2{margin:0 0 7px;font-size:16px}
      .sale-payment-confirmation p{margin:5px 0;color:#53635d}
      .sale-payment-confirmation strong{display:block;margin:7px 0;font-size:22px}
      .sale-invoice--payment-receipt .sale-invoice-meta{grid-template-columns:1fr 1fr;margin:14px 0}
      .sale-invoice--payment-receipt .sale-invoice-meta-card{min-height:118px;border:0;border-radius:0}
      .sale-invoice--payment-receipt .sale-invoice-meta-card:first-child{background:#f4f5f6}
      .sale-invoice--payment-receipt .sale-invoice-meta-card:nth-child(2){background:#ddf8e9}
      .sale-invoice--payment-receipt .sale-invoice-meta-card h3{padding-bottom:7px;border-bottom:1px solid #dce5df;color:#16734f}
      .sale-invoice--payment-receipt .sale-invoice-status{background:#ddf8e9;color:#16734f}
      .sale-payment-balance{width:min(460px,100%);margin:14px auto}
      .sale-payment-balance-row{display:flex;justify-content:space-between;gap:12px;padding:8px;border-bottom:1px solid #e6ebe7;color:#68736e;font-size:10px}
      .sale-payment-balance-row strong{color:#26332d;white-space:nowrap}
      .sale-payment-balance-row--paid{background:#087f5b;color:#fff}
      .sale-payment-balance-row--paid strong{color:#fff}
      .sale-payment-balance-row--after{font-size:12px;font-weight:bold}
      .sale-payment-balance-row--after strong{color:#a63246}
      .sale-payment-notes{margin:14px 0;padding:11px;background:#fffafd}
      .sale-payment-notes h3{margin:0 0 8px;color:#16734f;font-size:11px}
      .sale-payment-notes p{margin:4px 0;color:#53635d;font-size:10px}
      .sale-payment-signatures{display:grid;grid-template-columns:1fr 1fr;gap:28px;margin:20px 0 8px}
      .sale-payment-signatures>div{min-height:86px;padding-top:5px;color:#53635d;font-size:10px;text-align:center}
      .sale-payment-stamp-slot{display:flex;height:60px;align-items:center;justify-content:center}
      .sale-payment-company-signature img{display:block;width:105px;height:58px;object-fit:contain}
      .sale-payment-signature-line{width:58%;margin:3px auto 5px;border-top:1px solid #77827c}
      .sale-payment-signature-line--client{margin-top:34px}
      .sale-payment-generated{margin-top:14px;padding-top:9px;border-top:1px solid #dce5df;color:#16734f;font-size:9px;text-align:center}
      .sale-payment-generated small{display:block;margin-top:3px;color:#73807b;font-style:italic}
      @media print{.sale-invoice{print-color-adjust:exact;-webkit-print-color-adjust:exact}.sale-invoice-table tr{break-inside:avoid;page-break-inside:avoid}}
      @media print{.sale-payment-confirmation,.sale-payment-balance-row--paid{print-color-adjust:exact;-webkit-print-color-adjust:exact}}
      @media(max-width:600px){.sale-invoice-header{grid-template-columns:1fr}.sale-invoice-heading{text-align:left}.sale-invoice-meta,.sale-invoice--payment-receipt .sale-invoice-meta{grid-template-columns:1fr}.sale-payment-signatures{gap:12px}}
      </style>`);
  }
  if (content.includes('purchase-voucher')) {
    documentHtml = documentHtml.replace('<body>', '<body class="purchase-voucher-print">');
    documentHtml = documentHtml.replace('</style>', `
      body.purchase-voucher-print>header,body.purchase-voucher-print>.report-company-footer{display:none}
      body.purchase-voucher-print>main{margin:0}
      .purchase-voucher{font:12px Arial,sans-serif}
      .purchase-voucher-heading{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:0 0 12px;border-bottom:3px solid #198754}
      .purchase-voucher--in .purchase-voucher-heading{border-color:#b7791f}
      .purchase-voucher--in .purchase-voucher-heading h1{color:#9a5b13}
      .purchase-voucher--out .purchase-voucher-heading{border-color:#b4534b}
      .purchase-voucher--out .purchase-voucher-heading h1{color:#a5413b}
      .purchase-voucher-heading>div{width:auto}
      .purchase-voucher-company{display:flex;align-items:center;gap:12px}
      .purchase-voucher-company .report-company-logo{position:static;width:68px;height:68px;flex:0 0 68px;object-fit:contain}
      .purchase-voucher-heading h1{margin:0;color:#176b45;font-size:22px}
      .purchase-voucher-heading h2{margin:0 0 4px;color:#1d2926;font-size:16px}
      .purchase-voucher-heading p{margin:4px 0;color:#53635d;font-size:10px}
      .purchase-voucher-reference{color:#176b45;font-weight:bold}
      .purchase-voucher-meta{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin:14px 0}
      .purchase-voucher-meta>div{padding:10px 12px;border-left:3px solid #198754;background:#edf8f0}
      .purchase-voucher--in .purchase-voucher-meta>div{border-left-color:#b7791f;background:#fff5e6}
      .purchase-voucher--out .purchase-voucher-meta>div{border-left-color:#b4534b;background:#fff4f1}
      .purchase-voucher-meta strong{display:block;margin-bottom:5px;color:#176b45;font-size:10px;text-transform:uppercase}
      .purchase-voucher--in .purchase-voucher-meta strong{color:#9a5b13}
      .purchase-voucher--out .purchase-voucher-meta strong{color:#a5413b}
      .purchase-voucher-meta p{margin:3px 0;font-size:10px}
      .purchase-voucher .purchase-voucher-table{margin:10px 0}
      .purchase-voucher .purchase-voucher-table th{background:#176b45;color:#fff}
      .purchase-voucher--in .purchase-voucher-table th{background:#9a5b13}
      .purchase-voucher--out .purchase-voucher-table th{background:#a5413b}
      .purchase-voucher-total{margin:12px 0;padding:10px 12px;background:#edf8f0;color:#176b45;font-size:15px;font-weight:bold;text-align:right}
      .purchase-voucher--in .purchase-voucher-total{background:#fff0d6;color:#9a5b13}
      .purchase-voucher--out .purchase-voucher-total{background:#fff0ed;color:#a5413b}
      .purchase-voucher-subheading{margin:15px 0 5px;color:#176b45;font-size:12px}
      .purchase-voucher .signature-row{align-items:flex-start;margin-top:26px}
      .purchase-voucher .signature-row>div{display:flex;min-height:112px;flex-direction:column;align-items:center;text-align:center}
      .purchase-voucher .stamp-signature{box-sizing:border-box;min-width:210px;justify-content:flex-start}
      .purchase-voucher .company-stamp-image{width:76px;height:62px;flex:0 0 62px;margin:5px auto 0;object-fit:contain}
      @media print{.purchase-voucher{print-color-adjust:exact;-webkit-print-color-adjust:exact}}
      </style>`);
  }
  if (content.includes('cash-movement-voucher')) {
    documentHtml = documentHtml.replace('<body>', '<body class="cash-movement-print">');
    documentHtml = documentHtml.replace('</style>', `
      body.cash-movement-print>header,body.cash-movement-print>.report-company-footer{display:none}
      body.cash-movement-print>main{margin:0}
      .cash-movement-voucher{padding:4px 0;font:12px Arial,sans-serif}
      .cash-movement-heading{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:0 0 13px;border-bottom:3px solid #198754}
      .cash-movement-company{display:flex;align-items:center;gap:10px}
      .cash-movement-company .report-company-logo{position:static;width:58px;height:58px;flex:0 0 58px;object-fit:contain}
      .cash-movement-heading h1{margin:0;color:#176b45;font-size:21px}
      .cash-movement-heading p{margin:5px 0 0;color:#53635d;font-size:10px}
      .cash-movement-voucher--in .cash-movement-heading{border-color:#16808a}
      .cash-movement-voucher--in .cash-movement-heading h1{color:#176b73}
      .cash-movement-voucher--in .cash-movement-amount{background:#e9f5f6;color:#176b73}
      .cash-movement-voucher--out .cash-movement-heading{border-color:#c5534b}
      .cash-movement-voucher--out .cash-movement-heading h1{color:#a5413b}
      .cash-movement-amount{margin:16px 0;padding:14px;background:#e8f5ed;color:#176b45;font-size:18px;font-weight:bold;text-align:center}
      .cash-movement-voucher--out .cash-movement-amount{background:#fff0ed;color:#a5413b}
      .cash-movement-details{margin:14px 0}
      .cash-movement-details p{padding:7px 9px;border-bottom:1px solid #e6ebe7}
      .cash-movement-voucher .signature-row{margin-top:36px}
      .cash-voucher-stamp{display:block;width:90px;height:52px;margin:4px auto 0;object-fit:contain}
      .cash-receipt-card .cash-voucher-stamp{width:45px;height:25px}
      @media print{.cash-movement-voucher{print-color-adjust:exact;-webkit-print-color-adjust:exact}}
      </style>`);
  }
  if (content.includes('cash-receipt-sheet')) documentHtml = documentHtml.replace('</style>', '@page{size:A4 landscape;margin:5mm}body.cash-receipt-print>header,body.cash-receipt-print>.report-company-footer{display:none}body.cash-receipt-print>main{margin:0;padding:0}.cash-receipt-sheet{height:198mm;width:100%;display:flex;flex-direction:column;overflow:hidden;break-after:page;page-break-after:always}.cash-receipt-sheet:last-child{break-after:auto;page-break-after:auto}.cash-receipt-sheet-heading{flex:0 0 auto;text-align:center;margin:0 0 2mm}.cash-receipt-sheet-heading h2{font-size:12px;margin:0 0 2px}.cash-receipt-sheet-heading p{font-size:8px;margin:0}.cash-receipt-grid-viewport{flex:1 1 auto;min-height:0;overflow:hidden;position:relative}.cash-receipt-grid{height:100%;display:grid;grid-template-columns:repeat(2,minmax(0,1fr));grid-template-rows:repeat(2,minmax(0,1fr));align-content:stretch;gap:2mm;transform-origin:top left}.cash-receipt-card{min-height:0;overflow:hidden;border:1px solid #9aa9a1;padding:2mm;break-inside:avoid;page-break-inside:avoid}.cash-receipt-sheet--single .cash-receipt-card{grid-column:1/-1;grid-row:1}.cash-receipt-card h2{font-size:10px;margin:1mm 0}.cash-receipt-card p{font-size:8px;margin:1mm 0}.cash-receipt-card .signature-row{margin-top:4mm;gap:2mm}.cash-receipt-card .signature-row div{font-size:7px;padding-top:1mm}</style>');
  if (content.includes('cash-receipt-sheet')) documentHtml = documentHtml.replace('</style>', '.cash-receipt-card .cash-movement-heading{gap:4px;padding-bottom:3px}.cash-receipt-card .cash-movement-heading h1{font-size:9px}.cash-receipt-card .cash-movement-heading p,.cash-receipt-card .cash-movement-heading strong{font-size:7px}.cash-receipt-card .cash-movement-details{margin:2px 0}.cash-receipt-card .cash-movement-details p{padding:1px 0;font-size:7px}.cash-receipt-card .cash-movement-amount{margin:3px 0;padding:3px;font-size:8px}.cash-movement-voucher.cash-receipt-card .signature-row{margin-top:4px}</style>');
  if (orientation === 'landscape') documentHtml = documentHtml.replace('</style>', '@media print{.stock-card-report .dashboard-grid{grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.stock-card-report .stat-card{margin:0}.stock-card-report .report-table th,.stock-card-report .report-table td{padding:4px;font-size:9px}.stock-card-report .report-table{table-layout:fixed}.stock-card-report .report-table th,.stock-card-report .report-table td{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.stock-card-page{display:flex;flex-direction:column;break-after:page;page-break-after:always;min-height:184mm;break-inside:avoid}.stock-card-page--first{min-height:126mm}.stock-card-page:last-child{break-after:auto;page-break-after:auto}.stock-page-footer{margin-top:auto;break-inside:avoid}.stock-page-footer p{margin:3px 0;padding:4px;background:#eaf3ee}.stock-carryover{padding:5px;background:#fff6dc}}</style>');
  if (content.includes('data-invoice-qr')) documentHtml = documentHtml.replace('</style>', '@media print{.sale-invoice-summary{display:grid;grid-template-columns:minmax(0,1fr) 92px;align-items:center;gap:10px}.sale-invoice-summary>.document-qr{display:flex;flex-direction:column;align-items:center;gap:4px;margin:0;text-align:center}.sale-invoice-summary>.document-qr img{width:76px;height:76px}.sale-invoice-summary>.document-qr span{font-size:7px}}</style>');
  const logo = companyLogoMarkup();
  if (logo) documentHtml = documentHtml.replace('<header>', `<header>${logo}`);
  documentHtml = documentHtml.replace('</style>', '.report-company-logo{position:absolute;left:0;top:0;width:76px;height:76px;object-fit:contain}.company-stamp-image{display:block;width:150px;height:90px;object-fit:contain;margin:10px 0 0}.stamp-signature{min-height:120px}</style>');
  printWindow.document.write(documentHtml);
  printWindow.document.close();
  // Certains navigateurs n’émettent pas load après l’écriture d’un document neuf.
  window.setTimeout(startPrinting, 800);
}
function purchaseVoucherMarkup(data) {
  const {purchase, details, allocations = []} = data;
  const movement = purchase.movement_type === 'OUT' ? 'BON DE SORTIE' : 'BON D’ENTRÉE';
  const stamp = sessionUser?.enterprise_cachet ? `<img class="company-stamp-image" src="${escapeHtml(companyImageUrl(sessionUser.enterprise_cachet))}" alt="Cachet ${escapeHtml(sessionUser.enterprise_name || 'entreprise')}">` : '';
  const perishable = details.some(row => row.date_expiration);
  const detailRows = details.map(row => {
    const unit = escapeHtml(row.unit_abbreviation || row.unit_name || '');
    const remaining = Math.max(0, Number(row.quantity || 0) - Number(row.quantity_out || 0));
    return `<tr><td>${escapeHtml(row.sku)}</td><td>${escapeHtml(row.product_name)}</td><td>${Number(row.quantity)} ${unit}</td>${perishable ? `<td>${escapeHtml(row.date_expiration || '—')}</td><td>${Number(row.quantity_out || 0)} ${unit}</td><td>${remaining} ${unit}</td>` : ''}<td>${moneyLabel(row.unit_cost)} ${escapeHtml(row.monais || '')}</td><td>${moneyLabel(row.subtotal)} ${escapeHtml(row.monais || '')}</td></tr>`;
  }).join('');
  const perishableHeaders = perishable ? '<th>Expiration du lot</th><th>Quantité sortie</th><th>Solde du lot</th>' : '';
  const detailColumnCount = perishable ? 8 : 5;
  const detailsHtml = `<table class="report-table purchase-voucher-table" data-skip-report-totals="true"><thead><tr><th>Référence</th><th>Produit</th><th>Quantité</th>${perishableHeaders}<th>Coût unitaire</th><th>Total</th></tr></thead><tbody>${detailRows || `<tr><td colspan="${detailColumnCount}">Aucun détail disponible</td></tr>`}</tbody></table><p class="purchase-voucher-total">Total : ${moneyLabel(purchase.total_amount)} ${escapeHtml(details[0]?.monais || '')}</p>${allocations.length ? `<h2 class="purchase-voucher-subheading">Lots consommés — expiration la plus proche en premier</h2><table class="report-table purchase-voucher-table" data-skip-report-totals="true"><thead><tr><th>Produit</th><th>Approvisionnement source</th><th>Date d’expiration</th><th>Quantité prélevée</th></tr></thead><tbody>${allocations.map(row => `<tr><td>${escapeHtml(row.product_name)} (${escapeHtml(row.sku)})</td><td>${escapeHtml(row.purchase_no)}</td><td>${escapeHtml(row.date_expiration || '—')}</td><td>${Number(row.quantity)} ${escapeHtml(row.unit_abbreviation || row.unit_name || '')}</td></tr>`).join('')}</tbody></table>` : ''}<div class="signature-row"><div class="stamp-signature">Signature et cachet${stamp}</div><div>Réceptionné / validé : signature</div></div>`;
  const contact = purchase.supplier_contact || purchase.supplier_phone || purchase.supplier_email || '—';
  const partyDetails = purchase.movement_type === 'OUT'
    ? `<div><strong>Motif de sortie</strong><p>${escapeHtml(purchase.motif_sortie || '—')}</p></div>`
    : `<div><strong>Fournisseur</strong><p>${escapeHtml(purchase.supplier_name || 'Non renseigné')}</p><p>${escapeHtml(contact)}</p></div>`;
  const content = `<article class="purchase-voucher purchase-voucher--${purchase.movement_type === 'OUT' ? 'out' : 'in'}"><header class="purchase-voucher-heading"><div class="purchase-voucher-company">${companyLogoMarkup()}<div><h2>${escapeHtml(sessionUser?.enterprise_name || 'ALBA-GEST')}</h2><p>${escapeHtml(sessionUser?.enterprise_address || '')}</p><p>${escapeHtml(sessionUser?.enterprise_phone || '')}</p></div></div><div><h1>${movement}</h1><p class="purchase-voucher-reference">N° ${escapeHtml(purchase.purchase_no)}</p><p>${escapeHtml(purchaseStatusLabel(purchase.status))}</p></div></header><section class="purchase-voucher-meta">${partyDetails}<div><strong>Détails du mouvement</strong><p><b>Date :</b> ${escapeHtml(dateLabel(purchase.purchase_date))}</p><p><b>Succursale :</b> ${escapeHtml(purchase.branch_name || '—')}</p></div></section>${detailsHtml}</article>`;
  const qr = documentQrMarkup(purchase.branch_id, {type:movement, numero:purchase.purchase_no, date:purchase.purchase_date, statut:purchaseStatusLabel(purchase.status), succursale:purchase.branch_name, fournisseur:purchase.supplier_name || null, motif:purchase.motif_sortie || null, total:Number(purchase.total_amount), monnaie:details[0]?.monais || '', produits:details.map(row=>({reference:row.sku, nom:row.product_name, quantite:Number(row.quantity), cout_unitaire:Number(row.unit_cost), total:Number(row.subtotal), monnaie:row.monais, expiration:row.date_expiration || null}))});
  return {title:movement, content:content.replace('<div class="signature-row">', `${qr}<div class="signature-row">`), orientation:perishable ? 'landscape' : 'portrait'};
}
async function printPurchaseVoucher(button) {
  if (button.disabled) return;
  const printWindow = window.open('', '_blank');
  if (!printWindow) { showToast('Autorisez les fenêtres contextuelles pour imprimer le bon.'); return; }
  const buttonLabel = button.querySelector('span');
  const originalLabel = buttonLabel?.textContent || 'Imprimer';
  button.disabled = true;
  button.setAttribute('aria-busy', 'true');
  if (buttonLabel) buttonLabel.textContent = 'Préparation…';
  try {
    const data = await fetchReportData('purchase-voucher', {achat_id:button.dataset.purchaseVoucher});
    const voucher = purchaseVoucherMarkup(data);
    printReportInWindow(printWindow, voucher.title, voucher.content, '', voucher.orientation);
    showToast('Bon prêt : choisissez le format avant l’impression.');
  } catch (error) { printWindow.close(); showToast(`Impression du bon impossible : ${error.message}`); }
  finally {
    button.disabled = false;
    button.removeAttribute('aria-busy');
    if (buttonLabel) buttonLabel.textContent = originalLabel;
  }
}
async function startSalePayment({saleId,amount,currency,branchId,invoice}){
  await openPaymentEntry({title:'Payer la facture',amount,currency,branchId,referenceTitle:`Facture ${invoice}`,isInbound:true,submit:async payload=>{payload.vente_id=saleId;payload.monais=currency;payload.source='CASH';const response=await fetch('../backend/public/auth.php?action=collect-sale-payment',{method:'POST',headers:{'Content-Type':'application/json'},credentials:'include',body:JSON.stringify(payload)});const result=await readJson(response);if(!response.ok||!result.success)throw new Error(result.message||'Validation du paiement impossible.');showCashConfirmation(result.message||'Paiement de vente enregistré.');loadSalesRows();loadCashRows();loadPendingSales();}});
}
async function confirmSalePayment(button){
  const saleId=Number(button.dataset.salePayCash),branchId=Number(button.dataset.saleBranch),invoice=button.dataset.saleInvoiceNo||'';
  let balances=[];
  try{balances=JSON.parse(button.dataset.saleBalances||'[]').filter(balance=>Number(balance.due)>0&&String(balance.monais||'').trim()!=='');}catch{showToast('Les monnaies dues de cette facture sont invalides.');return;}
  if(!saleId||!branchId||!balances.length){showToast('Aucun montant ne reste à payer sur cette facture.');return;}
  if(balances.length===1){await startSalePayment({saleId,amount:Number(balances[0].due),currency:balances[0].monais,branchId,invoice});return;}
  const modal=document.createElement('div');modal.className='entity-modal';modal.innerHTML=`<section class="entity-dialog"><h2>Payer la facture ${escapeHtml(invoice)}</h2><p class="panel-subtitle">Sélectionnez le total dans la monnaie que le client règle.</p><form class="entity-form"><label class="full">Monnaie à régler<select name="monais" required>${balances.map(balance=>`<option value="${escapeHtml(balance.monais)}" data-due="${Number(balance.due)}">${escapeHtml(balance.monais)} · Reste ${moneyCurrencyLabel(balance.due,balance.monais)}</option>`).join('')}</select></label><div class="entity-modal-actions full"><button type="button" class="modal-cancel">Annuler</button><button class="modal-submit">Continuer vers la caisse</button></div></form></section>`;document.body.appendChild(modal);
  const form=modal.querySelector('form'),currencySelect=form.elements.namedItem('monais');modal.querySelector('.modal-cancel').addEventListener('click',()=>modal.remove());form.addEventListener('submit',async event=>{event.preventDefault();const balance=balances.find(item=>item.monais===currencySelect.value);if(!balance)return;modal.remove();await startSalePayment({saleId,amount:Number(balance.due),currency:balance.monais,branchId,invoice});});
}
async function openSalePaymentById(saleId) {
  if (!hasAccess('modifier_caisse')) {
    showToast('Votre rôle ne permet pas d’enregistrer un paiement en caisse.');
    return;
  }
  try {
    const response = await fetch(`../backend/public/report-data.php?action=sale-receipt&vente_id=${encodeURIComponent(saleId)}`, {credentials:'include'});
    const result = await readJson(response);
    if (!response.ok || !result.success) throw new Error(result.message || 'Facture introuvable ou inaccessible.');
    const data = result.data;
    const sale = data.sale;
    const balances = saleCurrencyDueBalances(sale).filter(balance => Number(balance.due) > 0);
    if (sale.status === 'CANCELLED' || !balances.length) {
      showToast(sale.status === 'CANCELLED' ? 'Cette facture est annulée.' : 'Cette facture est déjà réglée.');
      return;
    }
    const paymentButton = document.createElement('button');
    paymentButton.dataset.salePayCash = String(sale.vente_id);
    paymentButton.dataset.saleBranch = String(sale.succursale_id);
    paymentButton.dataset.saleInvoiceNo = sale.invoice_no;
    paymentButton.dataset.saleBalances = JSON.stringify(balances);
    await confirmSalePayment(paymentButton);
  } catch (error) {
    showToast(error.message);
  }
}
function scannedInvoiceId(value) {
  try {
    const payload = JSON.parse(value);
    const id = Number(payload.sale_id || payload.vente_id);
    if (Number.isSafeInteger(id) && id > 0) return id;
  } catch {}
  try {
    const url = new URL(value);
    const id = Number(url.searchParams.get('payment_invoice') || url.searchParams.get('vente_id'));
    return Number.isSafeInteger(id) && id > 0 ? id : null;
  } catch {
    const match = String(value).trim().match(/^(?:ALBA[-_ ]?)?(?:FACTURE|INVOICE)[:/#= ]*(\d+)$/i) || String(value).trim().match(/^\d+$/);
    const id = Number(match?.[1] || match?.[0]);
    return Number.isSafeInteger(id) && id > 0 ? id : null;
  }
}
function qrCodesAllowedAtBranch(branchId) {
  if (!sessionUser?.enterprise_qr_codes_enabled || !branchId) return false;
  const branch = branchOptions.find(option => Number(option.succursale_id) === Number(branchId));
  const branchEnabled = branch
    ? Boolean(Number(branch.qr_codes_enabled))
    : Number(branchId) === Number(sessionUser.succursale_id) && Boolean(sessionUser.branch_qr_codes_enabled);
  return branchEnabled;
}
function documentQrMarkup(branchId, payload, saleId = 0) {
  if (!qrCodesAllowedAtBranch(branchId)) return '';
  return `<div class="document-qr" data-document-qr data-qr-branch="${Number(branchId)}" data-qr-payload="${escapeHtml(JSON.stringify(payload))}"${saleId ? ` data-invoice-qr="${Number(saleId)}"` : ''}></div>`;
}
function invoicePaymentUrl(saleId) {
  const baseUrl = sessionUser?.app_base_url || window.location.href;
  const url = new URL(baseUrl, window.location.href);
  url.search = '';
  url.hash = '';
  url.searchParams.set('payment_invoice', String(saleId));
  return url.toString();
}
async function openCameraCodeScanner({title, placeholder, onCode}) {
  const modal = document.createElement('div');
  modal.className = 'entity-modal';
  modal.innerHTML = `<section class="entity-dialog scanner-dialog"><h2>${escapeHtml(title)}</h2><p data-scanner-status>Autorisez la caméra ou saisissez le code manuellement.</p><video data-scanner-video playsinline muted></video><form class="entity-form"><label class="full">Code<input name="code" autocomplete="off" placeholder="${escapeHtml(placeholder)}" required autofocus></label><div class="entity-modal-actions full"><button type="button" class="modal-cancel">Fermer</button><button class="modal-submit">Utiliser ce code</button></div></form></section>`;
  document.body.appendChild(modal);
  const video = modal.querySelector('[data-scanner-video]');
  const status = modal.querySelector('[data-scanner-status]');
  const form = modal.querySelector('form');
  let stream = null;
  let active = true;
  let completed = false;
  let frameRequest = 0;
  const stop = () => {
    active = false;
    cancelAnimationFrame(frameRequest);
    stream?.getTracks().forEach(track => track.stop());
    modal.remove();
  };
  const finish = async value => {
    if (completed) return;
    completed = true;
    stop();
    await onCode(String(value).trim());
  };
  modal.querySelector('.modal-cancel').addEventListener('click', stop);
  form.addEventListener('submit', event => { event.preventDefault(); finish(form.elements.namedItem('code').value); });
  if (!window.BarcodeDetector || !navigator.mediaDevices?.getUserMedia) {
    video.hidden = true;
    status.textContent = 'Caméra non prise en charge ici. Saisissez le code ou utilisez un lecteur USB.';
    return;
  }
  try {
    const supported = await window.BarcodeDetector.getSupportedFormats();
    const formats = ['qr_code', 'code_128', 'code_39', 'ean_13', 'ean_8', 'upc_a', 'upc_e', 'itf'].filter(format => supported.includes(format));
    if (!formats.length) throw new Error('Aucun format de code pris en charge par ce navigateur.');
    const detector = new window.BarcodeDetector({formats});
    stream = await navigator.mediaDevices.getUserMedia({video:{facingMode:{ideal:'environment'}}, audio:false});
    if (!active) { stream.getTracks().forEach(track => track.stop()); return; }
    video.srcObject = stream;
    await video.play();
    status.textContent = 'Placez le code dans le cadre de la caméra.';
    const scanFrame = async () => {
      if (!active) return;
      if (video.readyState >= HTMLMediaElement.HAVE_CURRENT_DATA) {
        try {
          const codes = await detector.detect(video);
          if (codes[0]?.rawValue) { await finish(codes[0].rawValue); return; }
        } catch { status.textContent = 'Lecture impossible. Saisissez le code manuellement.'; }
      }
      frameRequest = requestAnimationFrame(scanFrame);
    };
    scanFrame();
  } catch (error) {
    video.hidden = true;
    stream?.getTracks().forEach(track => track.stop());
    status.textContent = `${error.message || 'Caméra inaccessible.'} Vous pouvez saisir le code manuellement.`;
  }
}
async function viewPendingSale(button) {
  try {
    const data = await fetchReportData('sale-receipt', {vente_id:button.dataset.saleView});
    const sale = data.sale;
    const rows = data.details.map(item => `<tr><td>${escapeHtml(item.product_name)}</td><td>${Number(item.quantity)}</td><td>${moneyCurrencyLabel(item.unit_price, item.monais)}</td><td>${moneyCurrencyLabel(item.subtotal, item.monais)}</td></tr>`).join('');
    const due = saleCurrencyDueBalances(sale).map(balance => moneyCurrencyLabel(balance.due, balance.monais)).join(' · ');
    const modal = document.createElement('div');
    modal.className = 'entity-modal';
    modal.innerHTML = `<section class="entity-dialog"><h2>Vente ${escapeHtml(sale.invoice_no)}</h2><p class="panel-subtitle">${escapeHtml(sale.client_name || 'Client comptoir')} · ${escapeHtml(dateLabel(sale.sale_date))}</p><div style="overflow:auto"><table class="data-table"><thead><tr><th>Article</th><th>Quantité</th><th>Prix</th><th>Total</th></tr></thead><tbody>${rows}</tbody></table></div><p><strong>Total par monnaie :</strong> ${saleCurrencyAmounts(sale,'total_amount')}<br><strong>Déjà payé :</strong> ${saleCurrencyAmounts(sale,'amount_paid')}<br><strong>Reste à payer :</strong> ${due}</p><div class="entity-modal-actions">${sale.status==='PENDING'&&Number(sale.amount_paid)<=0&&hasAccess('modifier_ventes')?`<button type="button" data-sale-edit="${Number(sale.vente_id)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L8 18l-4 1 1-4Z"/></svg> Modifier la facture</button>`:''}<button type="button" class="modal-cancel">Fermer</button></div></section>`;
    document.body.appendChild(modal);
    modal.querySelector('.modal-cancel').addEventListener('click', () => modal.remove());
  } catch (error) {
    showToast(error.message);
  }
}
function saleDocumentHeaderMarkup(sale, title, number, status = '', documentDate = sale.sale_date, extraDetails = '', partyTitle = 'Client', detailTitle = 'Détails du document', includeSalesContext = true) {
  const companyDetails=[sessionUser?.enterprise_address,sessionUser?.enterprise_phone&&`Tél. : ${sessionUser.enterprise_phone}`,sessionUser?.enterprise_email,sessionUser?.enterprise_rccm&&`RCCM : ${sessionUser.enterprise_rccm}`,sessionUser?.enterprise_boite_postale&&`BP : ${sessionUser.enterprise_boite_postale}`]
    .filter(Boolean).map(value=>`<p>${escapeHtml(value)}</p>`).join('');
  const salesContext = includeSalesContext ? `<p><strong>Succursale :</strong> ${escapeHtml(sale.branch_name||'—')}</p><p><strong>Vendeur :</strong> ${escapeHtml(sale.seller_name||sale.cashier||'—')}</p>` : '';
  return `<header class="sale-invoice-header"><div class="sale-invoice-company">${companyLogoMarkup()}<div class="sale-invoice-company-copy"><h2>${escapeHtml(sessionUser?.enterprise_name||'ALBA-GEST')}</h2>${companyDetails}</div></div><div class="sale-invoice-heading"><h1>${escapeHtml(title)}</h1><p class="sale-invoice-number">N° ${escapeHtml(number)}</p>${status?`<span class="sale-invoice-status">${escapeHtml(status)}</span>`:''}</div></header><section class="sale-invoice-meta"><div class="sale-invoice-meta-card"><h3>${escapeHtml(partyTitle)}</h3><p><strong>${escapeHtml(sale.client_name||'Client comptoir')}</strong></p></div><div class="sale-invoice-meta-card"><h3>${escapeHtml(detailTitle)}</h3><p><strong>Date :</strong> ${escapeHtml(dateLabel(documentDate))}</p>${salesContext}${extraDetails}</div></section>`;
}
function saleDocumentSignatureMarkup() {
  const stamp=sessionUser?.enterprise_cachet?`<img src="${escapeHtml(companyImageUrl(sessionUser.enterprise_cachet))}" alt="Cachet ${escapeHtml(sessionUser.enterprise_name||'entreprise')}">`:'';
  return `<section class="sale-invoice-signature"><div>Signature et cachet${stamp}</div></section><p class="sale-invoice-generated">Document généré le ${escapeHtml(new Date().toLocaleString('fr-FR'))}</p>`;
}
async function saleInvoiceMarkup(saleId, showQrWarnings = true) {
    const data=await fetchReportData('sale-receipt',{vente_id:saleId});
    const sale=data.sale;
    const formatInvoiceMoney=(amount,currency)=>escapeHtml(moneyCurrencyLabel(amount,currency));
    const rows=data.details.map((row,index)=>{
      const unit=row.unit_symbol||row.unit_name||'';
      const discount=Number(row.discount_amount||0);
      const quantity=Number(row.quantity).toLocaleString('fr-FR',{maximumFractionDigits:3});
      const reference=row.sku?`<small>Réf. ${escapeHtml(row.sku)}</small>`:'';
      return `<tr><td>${index+1}</td><td><strong>${escapeHtml(row.product_name)}</strong>${reference}</td><td>${quantity} ${escapeHtml(unit)}</td><td>${formatInvoiceMoney(row.unit_price,row.monais)}</td><td>${discount>0?formatInvoiceMoney(discount,row.monais):'—'}</td><td><strong>${formatInvoiceMoney(row.subtotal,row.monais)}</strong></td></tr>`;
    }).join('');
    const paidByCurrency=new Map(salePaidCurrencyBalances(sale).map(balance=>[String(balance.monais||'').trim().toUpperCase(),Number(balance.amount_paid||0)]));
    const dueByCurrency=new Map(saleCurrencyDueBalances(sale).map(balance=>[String(balance.monais||'').trim().toUpperCase(),Number(balance.due||0)]));
    const totals=saleCurrencyBalances(sale).map(balance=>{
      const currency=String(balance.monais||'').trim();
      const normalizedCurrency=currency.toUpperCase();
      const paid=paidByCurrency.get(normalizedCurrency)||0;
      const due=dueByCurrency.get(normalizedCurrency)||0;
      return `<div class="sale-invoice-totals"><div class="sale-invoice-total sale-invoice-total--amount"><span>Total à payer</span><strong>${formatInvoiceMoney(balance.total_amount,currency)}</strong></div><div class="sale-invoice-total sale-invoice-total--paid"><span>Montant payé</span><strong>${formatInvoiceMoney(paid,currency)}</strong></div><div class="sale-invoice-total sale-invoice-total--due"><span>Reste à payer</span><strong>${formatInvoiceMoney(due,currency)}</strong></div></div>`;
    }).join('');
    const signature = saleDocumentSignatureMarkup();
    const qrPayload = {type:'FACTURE', sale_id:Number(sale.vente_id), numero:sale.invoice_no, date:sale.sale_date, client:sale.client_name || 'Client comptoir', succursale:sale.branch_name, total:saleCurrencyBalances(sale).map(balance=>({montant:Number(balance.total_amount), monnaie:balance.monais})), paye:salePaidCurrencyBalances(sale).map(balance=>({montant:Number(balance.amount_paid), monnaie:balance.monais})), reste:saleCurrencyDueBalances(sale).map(balance=>({montant:Number(balance.due), monnaie:balance.monais}))};
    if (showQrWarnings && !sessionUser?.enterprise_qr_codes_enabled) {
      showToast('QR non affiché : autorisez les QR codes dans les paramètres de l’entreprise.');
    } else if (showQrWarnings && !qrCodesAllowedAtBranch(sale.succursale_id)) {
      showToast('QR non affiché : autorisez les QR codes pour la succursale de cette vente.');
    }
    const qrPlaceholder = documentQrMarkup(sale.succursale_id, qrPayload, sale.vente_id);
    const content=`<article class="sale-invoice">${saleDocumentHeaderMarkup(sale,'FACTURE',sale.invoice_no,saleStatusLabel(sale.status))}<div class="sale-invoice-table-title">FACTURE N° ${escapeHtml(sale.invoice_no)}</div><table class="report-table sale-invoice-table" data-skip-report-totals="true"><thead><tr><th>#</th><th>Description</th><th>Quantité</th><th>Prix unit.</th><th>Remise</th><th>Montant</th></tr></thead><tbody>${rows||'<tr><td colspan="6">Aucun détail disponible</td></tr>'}</tbody></table><section class="sale-invoice-summary"><div>${totals}</div>${qrPlaceholder}</section>${signature}</article>`;
    return {title:`Facture ${sale.invoice_no}`, content, qrAvailable:qrCodesAllowedAtBranch(sale.succursale_id)};
}
async function printSaleInvoice(button) {
  const printWindow=window.open('','_blank');if(!printWindow){showToast('Autorisez les fenêtres contextuelles pour imprimer la facture.');return;}
  try {
    const invoice = await saleInvoiceMarkup(button.dataset.saleInvoice);
    printReportInWindow(printWindow, invoice.title, invoice.content);
  } catch (error) {
    printWindow.close();
    showToast(`Impression de la facture impossible : ${error.message}`);
  }
}
async function printSelectedSaleInvoices() {
  const saleIds=[...selectedSaleInvoices];
  if (!saleIds.length) return;
  const printWindow=window.open('','_blank');
  if (!printWindow) { showToast('Autorisez les fenêtres contextuelles pour imprimer les factures sélectionnées.'); return; }
  try {
    const invoices=await Promise.all(saleIds.map(saleId=>saleInvoiceMarkup(saleId,false)));
    const pages=[];
    for(let index=0;index<invoices.length;index+=2) pages.push(invoices.slice(index,index+2));
    const content=pages.map(page=>`<section class="sale-invoice-pair">${page.map(invoice=>invoice.content).join('')}</section>`).join('');
    printReportInWindow(printWindow,`Factures sélectionnées (${invoices.length})`,content);
    if (invoices.some(invoice=>!invoice.qrAvailable)) {
      showToast('QR non affiché pour certaines factures : vérifiez les autorisations QR de l’entreprise et des succursales.');
    }
    saleIds.forEach(saleId=>selectedSaleInvoices.delete(saleId));
    document.querySelectorAll('[data-sale-print-select]').forEach(checkbox=>{checkbox.checked=false;});
    syncSelectedSaleInvoicesButton();
  } catch (error) {
    if (!printWindow.closed) printWindow.close();
    showToast(`Impression groupée des factures impossible : ${error.message}`);
  }
}
async function printSalePaymentReceipt(button, existingPrintWindow = null, existingSaleData = null){
  const ownsPrintWindow=!existingPrintWindow;
  const printWindow=existingPrintWindow||window.open('','_blank');if(!printWindow){showToast('Autorisez les fenêtres contextuelles pour imprimer le reçu.');return;}
  try{
    const saleId=Number(button.dataset.salePaymentReceipt);
    const amount=Number(button.dataset.salePaymentAmount);
    if(saleId<1||amount<=0)throw new Error('Les informations de ce paiement sont invalides.');
    const data=existingSaleData||await fetchReportData('sale-receipt',{vente_id:saleId});
    const sale=data.sale;
    const currency=button.dataset.salePaymentCurrency||sale.monais||'';
    const currencyBalances=saleCurrencyBalances(sale);
    const paidByCurrency=new Map(salePaidCurrencyBalances(sale).map(balance=>[String(balance.monais||'').trim().toUpperCase(),Number(balance.amount_paid||0)]));
    const payments=data.payments||[];
    const selectedPaymentIndex=payments.findIndex(payment=>Number(payment.paiement_id)===Number(button.dataset.salePaymentId));
    const selectedPayment=selectedPaymentIndex>=0?payments[selectedPaymentIndex]:null;
    const selectedInvoiceCurrency=selectedPayment?.monais_facture||selectedPayment?.monais||currency;
    const selectedAmountApplied=Number(selectedPayment?.amount_applied??amount);
    const selectedRate=Number(selectedPayment?.exchange_rate||1);
    const inverseSelectedRate=selectedRate>0?1/selectedRate:0;
    const conversionSummary=selectedInvoiceCurrency!==currency?`<p><strong>Montant imputé à la facture :</strong> ${moneyCurrencyLabel(selectedAmountApplied,selectedInvoiceCurrency)} · <strong>Taux appliqué :</strong> 1 ${escapeHtml(currency)} = ${selectedRate.toLocaleString('fr-FR',{maximumFractionDigits:10})} ${escapeHtml(selectedInvoiceCurrency)} · <strong>Inverse :</strong> ${inverseSelectedRate.toLocaleString('fr-FR',{maximumFractionDigits:10})} ${escapeHtml(currency)} = 1 ${escapeHtml(selectedInvoiceCurrency)}</p>`:'';
    const normalizedInvoiceCurrency=String(selectedInvoiceCurrency).trim().toUpperCase();
    const invoiceBalance=currencyBalances.find(balance=>String(balance.monais||'').trim().toUpperCase()===normalizedInvoiceCurrency);
    const invoiceTotal=Number(invoiceBalance?.total_amount||0);
    const currentPaid=paidByCurrency.get(normalizedInvoiceCurrency)??Number(invoiceBalance?.amount_paid||0);
    const paidBefore=selectedPaymentIndex>=0
      ? payments.slice(0,selectedPaymentIndex).reduce((total,payment)=>{
          if(String(payment.monais_facture||payment.monais||'').trim().toUpperCase()!==normalizedInvoiceCurrency)return total;
          const applied=Number(payment.amount_applied??payment.amount);
          return total+(payment.payment_type==='REFUND'?-applied:applied);
        },0)
      : currentPaid-selectedAmountApplied;
    const balanceBefore=Math.max(0,invoiceTotal-Math.max(0,paidBefore));
    const balanceAfter=Math.max(0,balanceBefore-selectedAmountApplied);
    const reference=button.dataset.salePaymentReference;
    const paymentMode=selectedPayment?.payment_mode||button.dataset.salePaymentMode||'—';
    const paymentDate=selectedPayment?.payment_date||button.dataset.salePaymentDate||new Date().toISOString();
    const receiptDateCode=String(paymentDate).slice(0,10).replace(/\D/g,'');
    const paymentId=Number(selectedPayment?.paiement_id||button.dataset.salePaymentId||button.dataset.salePaymentNumber);
    const receiptNumber=paymentId
      ? `PAY-${receiptDateCode}-${String(paymentId).padStart(4,'0')}`
      : `${sale.invoice_no}-${receiptDateCode}`;
    const receiptDate=new Date(String(paymentDate).replace(' ','T'));
    const receiptDateLabel=Number.isNaN(receiptDate.getTime())
      ? dateLabel(paymentDate)
      : `${receiptDate.toLocaleDateString('fr-FR')} à ${receiptDate.toLocaleTimeString('fr-FR',{hour:'2-digit',minute:'2-digit'})}`;
    const paymentLocation=selectedPayment?.cash_name
      ? {label:'Caisse',name:selectedPayment.cash_name}
      : selectedPayment?.bank_name
        ? {label:'Banque',name:selectedPayment.bank_name}
        : {label:'Succursale',name:sale.branch_name||'—'};
    const receivedAmount=moneyCurrencyLabel(Number(selectedPayment?.amount??amount),currency);
    const stamp=sessionUser?.enterprise_cachet?`<img src="${escapeHtml(companyImageUrl(sessionUser.enterprise_cachet))}" alt="Cachet ${escapeHtml(sessionUser.enterprise_name||'entreprise')}">`:'';
    const generatedAt=new Date().toLocaleString('fr-FR');
    const paymentDetails=`<p><strong>Date :</strong> ${escapeHtml(receiptDateLabel)}</p><p><strong>${escapeHtml(paymentLocation.label)} :</strong> ${escapeHtml(paymentLocation.name)}</p><p><strong>Mode :</strong> ${escapeHtml(paymentMode)}</p><p><strong>Vente N° :</strong> ${escapeHtml(sale.invoice_no)}</p><p><strong>Motif :</strong> Paiement vente crédit N°${escapeHtml(sale.invoice_no)}</p>`;
    const content=`<article class="sale-invoice sale-invoice--payment sale-invoice--payment-receipt">${saleDocumentHeaderMarkup(sale,'REÇU DE PAIEMENT',receiptNumber,'ENCAISSEMENT',paymentDate,paymentDetails,'Payé par','Détails du reçu',false)}<section class="sale-payment-confirmation"><h2>✓ Paiement reçu</h2><p>Nous accusons réception de la somme de</p><strong>${escapeHtml(receivedAmount)}</strong><p>Mode de paiement : ${escapeHtml(paymentMode)}</p></section><section class="sale-payment-balance"><div class="sale-payment-balance-row"><span>Montant total de la vente :</span><strong>${escapeHtml(moneyCurrencyLabel(invoiceTotal,selectedInvoiceCurrency))}</strong></div><div class="sale-payment-balance-row"><span>Montant restant avant ce paiement :</span><strong>${escapeHtml(moneyCurrencyLabel(balanceBefore,selectedInvoiceCurrency))}</strong></div><div class="sale-payment-balance-row sale-payment-balance-row--paid"><span>Montant de ce paiement :</span><strong>${escapeHtml(moneyCurrencyLabel(selectedAmountApplied,selectedInvoiceCurrency))}</strong></div><div class="sale-payment-balance-row sale-payment-balance-row--after"><span>Montant restant après ce paiement :</span><strong>${escapeHtml(moneyCurrencyLabel(balanceAfter,selectedInvoiceCurrency))}</strong></div></section><section class="sale-payment-notes"><h3>Notes et références</h3><p>Motif : Paiement vente crédit N°${escapeHtml(sale.invoice_no)}</p>${reference?`<p>Référence : ${escapeHtml(reference)}</p>`:''}${conversionSummary||''}</section><section class="sale-payment-signatures"><div>Le client<div class="sale-payment-signature-line sale-payment-signature-line--client"></div>Signature</div><div class="sale-payment-company-signature">Pour l’entreprise<div class="sale-payment-stamp-slot">${stamp}</div><div class="sale-payment-signature-line"></div>Signature et cachet</div></section><p class="sale-payment-generated">Merci pour votre confiance !<small>Reçu généré le ${escapeHtml(generatedAt)}</small></p></article>`;
    const qr = documentQrMarkup(sale.succursale_id, {type:'RECU_PAIEMENT', numero:receiptNumber, facture:sale.invoice_no, date:paymentDate, montant:Number(selectedAmountApplied), monnaie:currency, mode:paymentMode, emplacement:paymentLocation.name, reference:reference || '', solde_avant:Number(balanceBefore), solde_apres:Number(balanceAfter)});
    const printableContent = content.replace('<section class="sale-payment-signatures">', `${qr}<section class="sale-payment-signatures">`);
    printReportInWindow(printWindow,`Reçu de paiement ${sale.invoice_no}`,printableContent);
  }catch(error){
    if(ownsPrintWindow){printWindow.close();showToast(`Impression du reçu impossible : ${error.message}`);}
    else throw error;
  }
}
async function printSaleReceipt(button){
  const printWindow=window.open('','_blank');if(!printWindow){showToast('Autorisez les fenêtres contextuelles pour imprimer le reçu.');return;}
  try {
    const data=await fetchReportData('sale-receipt',{vente_id:button.dataset.saleReceipt});
    const sale=data.sale;
    const paidByCurrency=new Map(salePaidCurrencyBalances(sale).map(balance=>[String(balance.monais||'').trim().toUpperCase(),Number(balance.amount_paid||0)]));
    const payments=data.payments||[];
    const paymentSummary=payments.length?`<h2>Règlements reçus</h2><table class="report-table"><thead><tr><th>Date</th><th>Mode</th><th>Référence</th><th>Montant</th></tr></thead><tbody>${payments.map(payment=>{const invoiceCurrency=payment.monais_facture||payment.monais;const converted=invoiceCurrency!==payment.monais;const rate=Number(payment.exchange_rate||1);const inverse=rate>0?1/rate:0;return `<tr><td>${escapeHtml(dateLabel(payment.payment_date))}</td><td>${escapeHtml(payment.payment_type==='REFUND'?`Remboursement — ${payment.payment_mode}`:payment.payment_mode)}</td><td>${escapeHtml(payment.reference||'—')}</td><td>${moneyCurrencyLabel(payment.amount,payment.monais)}${converted?`<br><small>Imputé : ${moneyCurrencyLabel(payment.amount_applied??payment.amount,invoiceCurrency)} · Taux : 1 ${escapeHtml(payment.monais)} = ${rate.toLocaleString('fr-FR',{maximumFractionDigits:10})} ${escapeHtml(invoiceCurrency)} · Inverse : ${inverse.toLocaleString('fr-FR',{maximumFractionDigits:10})} ${escapeHtml(payment.monais)} = 1 ${escapeHtml(invoiceCurrency)}</small>`:''}</td></tr>`;}).join('')}</tbody></table>`:'';
    const rows=data.details.map((row,index)=>{const unit=row.unit_symbol||row.unit_name||'';const quantity=Number(row.quantity).toLocaleString('fr-FR',{maximumFractionDigits:3});return `<tr><td>${index+1}</td><td><strong>${escapeHtml(row.product_name)}</strong>${row.sku?`<small>Réf. ${escapeHtml(row.sku)}</small>`:''}</td><td>${quantity} ${escapeHtml(unit)}</td><td>${escapeHtml(moneyCurrencyLabel(row.unit_price,row.monais))}</td><td>${Number(row.discount_percent)>0?escapeHtml(moneyCurrencyLabel(row.discount_amount,row.monais)):'—'}</td><td><strong>${escapeHtml(moneyCurrencyLabel(row.subtotal,row.monais))}</strong></td></tr>`;}).join('');
    const totals=saleCurrencyBalances(sale).map(balance=>{const currency=String(balance.monais||'').trim();const paid=paidByCurrency.has(currency.toUpperCase())?paidByCurrency.get(currency.toUpperCase()):Number(balance.amount_paid||0);const due=Math.max(0,Number(balance.total_amount||0)-paid);return `<div class="sale-invoice-totals"><div class="sale-invoice-total sale-invoice-total--amount"><span>Total facture</span><strong>${escapeHtml(moneyCurrencyLabel(balance.total_amount,currency))}</strong></div><div class="sale-invoice-total sale-invoice-total--paid"><span>Montant payé</span><strong>${escapeHtml(moneyCurrencyLabel(paid,currency))}</strong></div><div class="sale-invoice-total sale-invoice-total--due"><span>Reste à payer</span><strong>${escapeHtml(moneyCurrencyLabel(due,currency))}</strong></div></div>`;}).join('');
    const content=`<article class="sale-invoice sale-invoice--sale-receipt">${saleDocumentHeaderMarkup(sale,'REÇU DE VENTE',sale.invoice_no,saleStatusLabel(sale.status))}<div class="sale-invoice-table-title">DÉTAILS DE LA VENTE N° ${escapeHtml(sale.invoice_no)}</div><table class="report-table sale-invoice-table" data-skip-report-totals="true"><thead><tr><th>#</th><th>Description</th><th>Quantité</th><th>Prix unit.</th><th>Remise</th><th>Montant</th></tr></thead><tbody>${rows}</tbody></table><section class="sale-invoice-summary"><div>${totals}</div></section>${paymentSummary?`<h3 class="sale-invoice-section-title">Historique des règlements</h3>${paymentSummary.replace('<table class="report-table">','<table class="report-table sale-invoice-table" data-skip-report-totals="true">')}`:''}${saleDocumentSignatureMarkup()}<p class="sale-invoice-section-title">${escapeHtml('Les marchandises vendues ne peuvent pas être reprises.')}</p></article>`;
    const qr = documentQrMarkup(sale.succursale_id, {type:'RECU_VENTE', numero:sale.invoice_no, date:sale.sale_date, client:sale.client_name || 'Client comptoir', succursale:sale.branch_name, statut:saleStatusLabel(sale.status), total:saleCurrencyBalances(sale).map(balance=>({montant:Number(balance.total_amount), monnaie:balance.monais})), paye:salePaidCurrencyBalances(sale).map(balance=>({montant:Number(balance.amount_paid), monnaie:balance.monais})), reste:saleCurrencyDueBalances(sale).map(balance=>({montant:Number(balance.due), monnaie:balance.monais}))});
    const printableContent = content.replace('<section class="sale-invoice-signature">', `${qr}<section class="sale-invoice-signature">`);
    printReportInWindow(printWindow,`Reçu de vente — ${sale.invoice_no}`,printableContent,'Les marchandises vendues ne peuvent pas être reprises.');
  }catch(error){printWindow.close();showToast(`Impression du reçu impossible : ${error.message}`);}
}
async function printStockCard(button) {
  const printWindow = window.open('', '_blank');
  if (!printWindow) { showToast('Autorisez les fenêtres contextuelles pour imprimer la fiche de stock.'); return; }
  try {
    const select = document.getElementById('stock-branch');
    const branchId = select?.value || (sessionUser?.succursale_id && !sessionUser?.is_company_admin ? sessionUser.succursale_id : '');
    const params = {produit_id:button.dataset.stockCard};
    const filters = reportFilterValues();
    if (filters.from) params.date_debut = filters.from;
    if (filters.to) params.date_fin = filters.to;
    if (filters.search) params.recherche = filters.search;
    if (branchId) params.succursale_id = branchId;
    const data = await fetchReportData('stock-card', params);
    const product = data.product;
    const unit = product.unit_abbreviation || product.unit_name || '';
    const movements = data.movements;
    const entries = movements.filter(row => row.movement_type === 'ENTREE');
    const exits = movements.filter(row => row.movement_type === 'SORTIE');
    const movementTotals = rows => rows.reduce((total, row) => {
      const quantity = Number(row.quantity_moved || 0);
      total.quantity += quantity;
      total.amount += quantity * Number(row.unit_cost ?? product.cost_price ?? 0);
      return total;
    }, {quantity:0, amount:0});
    const entryTotals = movementTotals(entries);
    const exitTotals = movementTotals(exits);
    const periodStart = filters.from || movements[0]?.movement_date?.slice(0, 10);
    const periodEnd = filters.to || movements[movements.length - 1]?.movement_date?.slice(0, 10);
    const periodDays = periodStart && periodEnd
      ? Math.max(1, Math.floor((Date.parse(`${periodEnd}T00:00:00Z`) - Date.parse(`${periodStart}T00:00:00Z`)) / 86400000) + 1)
      : 1;
    const averageConsumption = exitTotals.quantity / periodDays;
    const mad = Number(data.mad || 0);
    const cmm = Number(data.cmm || 0);
    const madPeriodDays = Number(data.mad_period_days || 90);
    const coverageDays = data.coverage_days;
    const minimumStock = data.balances.reduce((sum, row) => sum + Number(row.min_stock_level || 0), 0);
    const movementRows = movements;
    const pageGroups = [];
    let movementOffset = 0;
    while (movementOffset < movementRows.length) {
      const pageSize = pageGroups.length === 0 ? 8 : 18;
      pageGroups.push(movementRows.slice(movementOffset, movementOffset + pageSize));
      movementOffset += pageSize;
    }
    if (!pageGroups.length) pageGroups.push([]);
    const totalsForRows = rows => rows.reduce((totals, row) => {
      if (row.movement_type !== 'ENTREE' && row.movement_type !== 'SORTIE') return totals;
      const quantity = Number(row.quantity_moved || 0);
      const amount = quantity * Number(row.unit_cost ?? product.cost_price ?? 0);
      const movementKind = row.movement_type === 'ENTREE' ? 'entries' : 'exits';
      totals[movementKind].quantity += quantity;
      totals[movementKind].amount += amount;
      return totals;
    }, {entries:{quantity:0, amount:0}, exits:{quantity:0, amount:0}});
    const formatRunningTotals = totals => `Entrées : ${totals.entries.quantity.toLocaleString('fr-FR')} ${escapeHtml(unit)} · ${escapeHtml(moneyCurrencyLabel(totals.entries.amount, product.monais))} | Sorties : ${totals.exits.quantity.toLocaleString('fr-FR')} ${escapeHtml(unit)} · ${escapeHtml(moneyCurrencyLabel(totals.exits.amount, product.monais))}`;
    let runningTotals = {entries:{quantity:0, amount:0}, exits:{quantity:0, amount:0}};
    const pageSections = pageGroups.map((pageRows, pageIndex) => {
      const pageTotals = totalsForRows(pageRows);
      const previousTotals = runningTotals;
      runningTotals = {
        entries:{quantity:previousTotals.entries.quantity + pageTotals.entries.quantity, amount:previousTotals.entries.amount + pageTotals.entries.amount},
        exits:{quantity:previousTotals.exits.quantity + pageTotals.exits.quantity, amount:previousTotals.exits.amount + pageTotals.exits.amount}
      };
      const firstPage = pageIndex === 0;
      const lastPage = pageIndex === pageGroups.length - 1;
      const rowsMarkup = pageRows.map(row => {
        const quantity = Number(row.quantity_moved || 0);
        const amount = quantity * Number(row.unit_cost ?? product.cost_price ?? 0);
        return `<tr><td>${escapeHtml(row.reference_id ? `#${Number(row.reference_id)}` : row.reference_type || '—')}</td><td>${escapeHtml(row.note || '—')}</td><td>${escapeHtml(dateLabel(row.movement_date))}</td><td>${quantity} ${escapeHtml(unit)}</td><td>${row.movement_type === 'SORTIE' ? `${quantity} ${escapeHtml(unit)}` : '—'}</td><td>${row.movement_type === 'ENTREE' ? `${quantity} ${escapeHtml(unit)}` : '—'}</td><td>${Number(row.quantity_after)} ${escapeHtml(unit)}</td><td>${escapeHtml(moneyCurrencyLabel(row.unit_cost ?? product.cost_price, product.monais))}</td><td>${escapeHtml(moneyCurrencyLabel(amount, product.monais))}</td><td>${escapeHtml(row.movement_type)}</td></tr>`;
      }).join('') || '<tr><td colspan="10">Aucun mouvement historique enregistré depuis l’activation du suivi.</td></tr>';
      const carryover = firstPage ? '' : `<p class="stock-carryover"><strong>Cumul reporté des pages précédentes :</strong> ${formatRunningTotals(previousTotals)}</p>`;
      const coverageLabel = coverageDays === null ? 'Indéterminée' : `${Number(coverageDays).toLocaleString('fr-FR', {maximumFractionDigits:1})} jours`;
      const summary = firstPage ? `<p><strong>Produit :</strong> ${escapeHtml(product.name)} · <strong>Référence :</strong> ${escapeHtml(product.sku)} · <strong>Unité :</strong> ${escapeHtml(unit || '—')}</p><div class="dashboard-grid"><div class="stat-card"><span class="stat-label">Consommation moyenne sur la période</span><div class="stat-value">${averageConsumption.toLocaleString('fr-FR', {maximumFractionDigits:2})} ${escapeHtml(unit)}</div></div><div class="stat-card"><span class="stat-label">MAD · moyenne / jour (${madPeriodDays} jours)</span><div class="stat-value">${mad.toLocaleString('fr-FR', {maximumFractionDigits:2})} ${escapeHtml(unit)}</div></div><div class="stat-card"><span class="stat-label">CMM · moyenne / mois</span><div class="stat-value">${cmm.toLocaleString('fr-FR', {maximumFractionDigits:2})} ${escapeHtml(unit)}</div></div><div class="stat-card"><span class="stat-label">Couverture estimée du stock</span><div class="stat-value">${escapeHtml(coverageLabel)}</div></div><div class="stat-card"><span class="stat-label">Stock maximum observé</span><div class="stat-value">${Number(data.stock_max || 0).toLocaleString('fr-FR')} ${escapeHtml(unit)}</div></div><div class="stat-card"><span class="stat-label">Stock minimum (seuil configuré)</span><div class="stat-value">${minimumStock.toLocaleString('fr-FR')} ${escapeHtml(unit)}</div></div></div><p class="report-note">Le MAD et le CMM sont calculés à partir des ventes et sorties validées sur la période choisie (${madPeriodDays} jours). La couverture estime le nombre de jours pendant lesquels le stock actuel peut répondre à cette consommation moyenne. Les stocks antérieurs à l’activation du suivi figurent dans la situation actuelle, sans détail.</p>` : `<p><strong>Fiche de stock — ${escapeHtml(product.name)} (${escapeHtml(product.sku)})</strong></p>`;
      const overallTotals = lastPage ? `<h2>Total général</h2><table class="report-table stock-grand-total" data-skip-report-totals="true"><thead><tr><th>Type</th><th>Quantité totale</th><th>Valeur totale au coût d’achat</th></tr></thead><tbody><tr><td>Entrées</td><td>${entryTotals.quantity.toLocaleString('fr-FR')} ${escapeHtml(unit)}</td><td>${escapeHtml(moneyCurrencyLabel(entryTotals.amount, product.monais))}</td></tr><tr><td>Sorties</td><td>${exitTotals.quantity.toLocaleString('fr-FR')} ${escapeHtml(unit)}</td><td>${escapeHtml(moneyCurrencyLabel(exitTotals.amount, product.monais))}</td></tr><tr class="report-total-row"><td>Cumul des entrées + sorties</td><td>${(entryTotals.quantity + exitTotals.quantity).toLocaleString('fr-FR')} ${escapeHtml(unit)}</td><td>${escapeHtml(moneyCurrencyLabel(entryTotals.amount + exitTotals.amount, product.monais))}</td></tr></tbody></table>` : '';
      return `<section class="stock-card-page${firstPage ? ' stock-card-page--first' : ''}"><div class="stock-card-page-content stock-card-report">${summary}${carryover}<h2>Historique des mouvements${firstPage ? '' : ' (suite)'}</h2><table class="report-table" data-skip-report-totals="true"><thead><tr><th>Référence</th><th>Motif</th><th>Date</th><th>Quantité</th><th>Quantité sortie</th><th>Quantité entrée</th><th>Solde du stock</th><th>Coût unitaire</th><th>Total mouvement</th><th>Statut</th></tr></thead><tbody>${rowsMarkup}</tbody></table></div><footer class="stock-page-footer"><p><strong>Sous-total page ${pageIndex + 1} :</strong> ${formatRunningTotals(pageTotals)}</p><p><strong>Cumul après page ${pageIndex + 1} :</strong> ${formatRunningTotals(runningTotals)}</p>${overallTotals}</footer></section>`;
    }).join('');
    const content = `<div class="stock-card-report">${pageSections}</div>`;
    printReportInWindow(printWindow, `Fiche de stock ${stockReportPeriod(filters, movements)} · ${product.name}`, content, '', 'landscape');
  } catch (error) { printWindow.close(); showToast(error.message); }
}
document.addEventListener('click', async event => {
  const accountingDraftEdit = event.target.closest('[data-accounting-draft-edit]');
  if (accountingDraftEdit) {
    await openAccountingEntryForm(Number(accountingDraftEdit.dataset.accountingDraftEdit));
    return;
  }
  const accountingDraftDelete = event.target.closest('[data-accounting-draft-delete]');
  if (accountingDraftDelete) {
    if (!window.confirm('Supprimer définitivement ce brouillon comptable ?')) return;
    try {
      const response = await fetch(`../backend/public/report-data.php?action=accounting-draft&ecriture_id=${encodeURIComponent(accountingDraftDelete.dataset.accountingDraftDelete)}`, {method: 'DELETE', credentials: 'include'});
      const result = await readJson(response);
      if (!response.ok || !result.success) throw new Error(result.message || 'Suppression du brouillon impossible.');
      await loadAccountingDrafts();
      showToast('Brouillon comptable supprimé.');
    } catch (error) {
      showToast(error.message);
    }
    return;
  }
  const accountingDraftValidate = event.target.closest('[data-accounting-draft-validate]');
  if (accountingDraftValidate) {
    if (!window.confirm('Valider cette écriture la rendra définitive et l’ajoutera aux états comptables. Continuer ?')) return;
    try {
      const response = await fetch('../backend/public/report-data.php?action=accounting-draft-validate', {method: 'POST', headers: {'Content-Type': 'application/json'}, credentials: 'include', body: JSON.stringify({ecriture_id: Number(accountingDraftValidate.dataset.accountingDraftValidate)})});
      const result = await readJson(response);
      if (!response.ok || !result.success) throw new Error(result.message || 'Validation du brouillon impossible.');
      await Promise.all([loadAccountingDrafts(), loadAccountingEntryRows(), loadAccountingReport()]);
      showToast('Brouillon comptable validé.');
    } catch (error) {
      showToast(error.message);
    }
    return;
  }
  const accountingEntryButton = event.target.closest('[data-account-entry-open]');
  if (accountingEntryButton) { await openAccountingEntryForm(); return; }
  const entryCancellationButton = event.target.closest('[data-entry-cancellation-request]');
  if (entryCancellationButton) { openEntryCancellationRequest(Number(entryCancellationButton.dataset.entryCancellationRequest)); return; }
  const cancellationDecisionButton = event.target.closest('[data-entry-cancellation-decision]');
  if (cancellationDecisionButton) {
    const decision = cancellationDecisionButton.dataset.entryCancellationDecision;
    const approve = decision === 'APPROUVER';
    if (!window.confirm(approve ? 'Approuver cette demande annulera définitivement l’écriture des états comptables. Continuer ?' : 'Refuser cette demande d’annulation ?')) return;
    try {
      const response = await fetch('../backend/public/report-data.php?action=accounting-cancellation-decision', {method: 'POST', headers: {'Content-Type': 'application/json'}, credentials: 'include', body: JSON.stringify({demande_id: Number(cancellationDecisionButton.dataset.cancellationRequestId), decision})});
      const result = await readJson(response);
      if (!response.ok || !result.success) throw new Error(result.message || 'Décision impossible.');
      await Promise.all([loadEntryCancellationRequests(), loadAccountingEntryRows()]);
      showToast(approve ? 'Écriture annulée.' : 'Demande refusée.');
    } catch (error) {
      showToast(error.message);
    }
    return;
  }
  const accountingCreateButton = event.target.closest('[data-account-create-open]');
  if (accountingCreateButton) { await openAccountingAccountForm(); return; }
  const accountingEditButton = event.target.closest('[data-account-edit]');
  if (accountingEditButton) { await openAccountingAccountForm(Number(accountingEditButton.dataset.accountEdit)); return; }
  const accountingDeleteButton = event.target.closest('[data-account-delete]');
  if (accountingDeleteButton) {
    if (!window.confirm('Supprimer ce compte comptable ? Les comptes système, parents ou utilisés dans des écritures ne peuvent pas être supprimés.')) return;
    try {
      const response = await fetch(`../backend/public/report-data.php?action=accounting-account&compte_id=${encodeURIComponent(accountingDeleteButton.dataset.accountDelete)}`, {method: 'DELETE', credentials: 'include'});
      const result = await readJson(response);
      if (!response.ok || !result.success) throw new Error(result.message || 'Suppression du compte impossible.');
      await loadAccountingAccounts();
      showToast('Compte comptable supprimé.');
    } catch (error) {
      showToast(error.message);
    }
    return;
  }
  const accountingReportButton = event.target.closest('[data-account-report-load]');
  if (accountingReportButton) { await loadAccountingReport(); return; }
  const accountingPrintButton = event.target.closest('[data-account-report-print]');
  if (accountingPrintButton) {
    const output = document.getElementById('accounting-report-result');
    const content = output?.innerHTML.trim();
    if (!content || output.textContent.trim() === 'Aucun état généré.') return;
    const title = document.getElementById('accounting-report-title')?.textContent || 'État financier';
    const meta = document.getElementById('accounting-report-meta')?.textContent || '';
    await printCurrentReport(title, `<p><strong>Période et monnaie :</strong> ${escapeHtml(meta)}</p>${content}`);
    return;
  }
  const supplierPaymentButton=event.target.closest('[data-supplier-payment]');if(supplierPaymentButton){await openSupplierPayment(supplierPaymentButton);return;}
  const pendingSaleViewButton = event.target.closest('[data-sale-view]');
  if (pendingSaleViewButton) { await viewPendingSale(pendingSaleViewButton); return; }
  const reportAction = event.target.closest('[data-report-action]');
  if (reportAction) {
    if (reportAction.dataset.reportAction === 'preview') openReportPreview();
    if (reportAction.dataset.reportAction === 'print') printCurrentReport();
    if (reportAction.dataset.reportAction === 'pdf') exportCurrentReportPdf();
    if (reportAction.dataset.reportAction === 'excel') exportReportExcel();
    return;
  }
  if (event.target.closest('[data-report-close]')) { event.target.closest('.report-modal')?.remove(); return; }
  if (event.target.closest('[data-print-selected-cash]')) { await printSelectedCashMovementReceipts(); return; }
  if (event.target.closest('[data-print-selected-sales]')) { await printSelectedSaleInvoices(); return; }
  if (event.target.closest('[data-cash-transfer-open]')) { await openCashTransferForm(); return; }
  if (event.target.closest('[data-cash-debt-open]')) { await openCashDebtForm(); return; }
  const debtPaymentButton=event.target.closest('[data-cash-debt-pay]');
  if(debtPaymentButton){
    await openCashDebtForm({dette_id:Number(debtPaymentButton.dataset.cashDebtPay),beneficiaire:debtPaymentButton.dataset.debtName,succursale_id:Number(debtPaymentButton.dataset.debtBranch),monais:debtPaymentButton.dataset.debtCurrency,solde_restant:Number(debtPaymentButton.dataset.debtBalance)});
    return;
  }
  const cashSalePayButton=event.target.closest('[data-sale-pay-cash]');if(cashSalePayButton){await confirmSalePayment(cashSalePayButton);return;}
  const saleInvoiceButton=event.target.closest('[data-sale-invoice],[data-sale-receipt]');
  if(saleInvoiceButton){await printSaleInvoice(saleInvoiceButton);return;}
  const salePaymentReceiptButton=event.target.closest('[data-sale-payment-receipt]');
  if(salePaymentReceiptButton){await printSalePaymentReceipt(salePaymentReceiptButton);return;}
  const cashMovementReceiptButton = event.target.closest('[data-cash-movement-receipt]');
  if (cashMovementReceiptButton) {
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
      showToast('Autorisez les fenêtres contextuelles pour imprimer le reçu.');
      return;
    }
    try {
      await printCashMovementReceipt(Number(cashMovementReceiptButton.dataset.cashMovementReceipt), printWindow);
    } catch (error) {
      if (!printWindow.closed) printWindow.close();
      showToast(`Impression du reçu impossible : ${error.message}`);
    }
    return;
  }
  const cashMovementButton=event.target.closest('[data-cash-movement-open]');if(cashMovementButton){openCashMovementForm(cashMovementButton.dataset.cashMovementOpen);return;}
  const cashCancellationRequestButton = event.target.closest('[data-cash-cancellation-request]');
  if (cashCancellationRequestButton) { openCashMovementCancellationRequest(Number(cashCancellationRequestButton.dataset.cashCancellationRequest)); return; }
  const cashCancellationDecisionButton = event.target.closest('[data-cash-cancellation-decision]');
  if (cashCancellationDecisionButton) {
    const decision = cashCancellationDecisionButton.dataset.cashCancellationDecision;
    const approve = decision === 'APPROUVER';
    if (!window.confirm(approve ? 'Approuver cette annulation créera une contre-opération et ajustera le solde de la caisse. Continuer ?' : 'Refuser cette demande d’annulation ?')) return;
    try {
      const response = await fetch('../backend/public/report-data.php?action=cash-cancellation-decision', {method: 'POST', headers: {'Content-Type': 'application/json'}, credentials: 'include', body: JSON.stringify({demande_id: Number(cashCancellationDecisionButton.dataset.cancellationRequestId), decision})});
      const result = await readJson(response);
      if (!response.ok || !result.success) throw new Error(result.message || 'Décision impossible.');
      await Promise.all([loadCashMovementCancellationRequests(), loadCashRows()]);
      showToast(approve ? 'Opération de caisse annulée.' : 'Demande refusée.');
    } catch (error) {
      showToast(error.message);
    }
    return;
  }
  const cashReopenButton=event.target.closest('[data-cash-reopen]');
  if(cashReopenButton){openCashForm({name:cashReopenButton.dataset.cashName,succursale_id:Number(cashReopenButton.dataset.cashBranch),monais:cashReopenButton.dataset.cashCurrency,mode_paiement_id:Number(cashReopenButton.dataset.cashMode),banque_id:Number(cashReopenButton.dataset.cashBank||0)});return;}
  const cashDeleteButton=event.target.closest('[data-cash-delete]');if(cashDeleteButton){if(!window.confirm('Supprimer cette caisse clôturée ? Les caisses avec des opérations ne peuvent pas être supprimées.'))return;try{const response=await fetch('../backend/public/auth.php?action=delete-cash',{method:'POST',headers:{'Content-Type':'application/json'},credentials:'include',body:JSON.stringify({caisse_id:Number(cashDeleteButton.dataset.cashDelete)})});const result=await readJson(response);if(!response.ok||!result.success)throw new Error(result.message||'Suppression impossible.');showCashConfirmation('Caisse supprimée avec succès.');loadCashRows();}catch(error){showToast(error.message);}return;}
  const saleEditButton=event.target.closest('[data-sale-edit]');
  if(saleEditButton){
    saleEditButton.closest('.entity-modal')?.remove();
    try {
      const response=await fetch(`../backend/public/auth.php?action=sale-details&vente_id=${Number(saleEditButton.dataset.saleEdit)}`,{credentials:'include',cache:'no-store'});
      const result=await readJson(response);
      if(!response.ok||!result.success)throw new Error(result.message||'Chargement de la facture impossible.');
      await openSaleForm(result.data);
    } catch(error) { showToast(error.message); }
    return;
  }
  const saleCancelButton=event.target.closest('[data-sale-cancel]');
  if(saleCancelButton){if(!window.confirm('Annuler cette vente ? Le stock sera rétabli et les éventuels paiements régularisés.'))return;try{const response=await fetch('../backend/public/auth.php?action=cancel-sale',{method:'POST',headers:{'Content-Type':'application/json'},credentials:'include',body:JSON.stringify({vente_id:Number(saleCancelButton.dataset.saleCancel)})});const result=await readJson(response);if(!response.ok||!result.success)throw new Error(result.message||'Annulation impossible.');showToast('Vente annulée et stock rétabli.');loadSalesRows();loadPendingSales();loadCashRows();loadStock();}catch(error){showToast(error.message);}return;}
  const cashCloseButton=event.target.closest('[data-cash-close]');
  if(cashCloseButton){const amount=window.prompt('Saisissez le solde compté à la clôture :','0');if(amount===null)return;const closing=Number(amount.replace(',','.'));if(!Number.isFinite(closing)||closing<0){showToast('Saisissez un montant valide.');return;}try{const response=await fetch('../backend/public/auth.php?action=close-cash',{method:'POST',headers:{'Content-Type':'application/json'},credentials:'include',body:JSON.stringify({caisse_id:Number(cashCloseButton.dataset.cashClose),solde_fermeture:closing})});const result=await readJson(response);if(!response.ok||!result.success)throw new Error(result.message||'Clôture impossible.');showCashConfirmation('Caisse clôturée avec succès.');loadCashRows();}catch(error){showToast(error.message);}return;}
  const cancelPurchaseButton = event.target.closest('[data-purchase-cancel]');
  const validatePurchaseButton = event.target.closest('[data-purchase-validate]');
  const forecastPurchaseReceiveButton = event.target.closest('[data-purchase-receive]');
  if (forecastPurchaseReceiveButton) {
    openForecastPurchaseReceipt(forecastPurchaseReceiveButton);
    return;
  }
  if (cancelPurchaseButton || validatePurchaseButton) {
    const purchaseId = Number(cancelPurchaseButton?.dataset.purchaseCancel || validatePurchaseButton?.dataset.purchaseValidate);
    const nextStatus = cancelPurchaseButton ? 'CANCELLED' : 'RECEIVED';
    if (!window.confirm(cancelPurchaseButton ? 'Annuler cet approvisionnement ?' : 'Valider cet approvisionnement et appliquer le mouvement au stock ?')) return;
    let expirationDate = null;
    if (validatePurchaseButton && validatePurchaseButton.closest('tr')?.cells[0]?.textContent.trim().startsWith('PREV-')) {
      const enteredExpiration = window.prompt('Date d’expiration du lot (AAAA-MM-JJ). Obligatoire pour les produits périssables; laissez vide sinon.', '');
      if (enteredExpiration === null) return;
      expirationDate = enteredExpiration.trim() || null;
    }
    try {
      const response = await fetch('../backend/public/auth.php?action=update-purchase-status', {method:'PATCH', headers:{'Content-Type':'application/json'}, credentials:'include', body:JSON.stringify({achat_id:purchaseId, status:nextStatus, date_expiration:expirationDate})});
      const result = await readJson(response);
      if (!response.ok || !result.success) throw new Error(result.message || 'Modification du statut impossible.');
      showToast('Statut de l’approvisionnement modifié.');
      loadPurchaseRows();
      loadStock();
    } catch (error) { showToast(error.message); loadPurchaseRows(); }
    return;
  }
  const purchaseVoucherButton = event.target.closest('[data-purchase-voucher]');
  if (purchaseVoucherButton) { await printPurchaseVoucher(purchaseVoucherButton); return; }
  const stockCardButton = event.target.closest('[data-stock-card]');
  if (stockCardButton) { await printStockCard(stockCardButton); return; }
  const stockSectionButton = event.target.closest('[data-stock-section]');
  if (stockSectionButton) { selectStockSection(stockSectionButton.dataset.stockSection); return; }
  const toggleCategories = event.target.closest('[data-toggle-categories]');
  if (toggleCategories) {
    selectStockSection('categories');
    renderCategoryRows();
    return;
  }
  if (event.target.closest('[data-create-client]')) { openEntityForm('client'); return; }
  if (event.target.closest('[data-create-supplier]')) { openEntityForm('supplier'); return; }
  if (event.target.closest('[data-create-purchase]')) { openEntityForm('purchase'); return; }
  const unitEdit = event.target.closest('[data-unit-edit]');
  if (unitEdit) {
    const units = await apiGet('unites_mesure');
    const unit = units.find(item => Number(item.unite_mesure_id) === Number(unitEdit.dataset.unitEdit));
    if (unit) openEntityForm('unit', unit);
    return;
  }
  const unitDelete = event.target.closest('[data-unit-delete]');
  if (unitDelete) {
    await deleteResource('unites_mesure', unitDelete.dataset.unitDelete, 'cette unité', async () => {
      await loadStock();
      await refreshUnitManager?.();
    });
    return;
  }
  const productEdit = event.target.closest('[data-product-edit]');
  if (productEdit) { const row = stockData.products.find(item => Number(item.produit_id) === Number(productEdit.dataset.productEdit)); if (row) openEntityForm('product', row); return; }
  const productDelete = event.target.closest('[data-product-delete]');
  if (productDelete) { await deleteResource('produits', productDelete.dataset.productDelete, 'ce produit', loadStock); return; }
  const categoryEdit = event.target.closest('[data-category-edit]');
  if (categoryEdit) { const row = stockData.categories.find(item => Number(item.category_id) === Number(categoryEdit.dataset.categoryEdit)); if (row) openEntityForm('category', row); return; }
  const categoryDelete = event.target.closest('[data-category-delete]');
  if (categoryDelete) { await deleteResource('categories', categoryDelete.dataset.categoryDelete, 'cette catégorie', loadStock); return; }
  const branchEdit = event.target.closest('[data-branch-edit]');
  if (branchEdit) { const rows = await apiGet('succursales'); const row = rows.find(item => Number(item.succursale_id) === Number(branchEdit.dataset.branchEdit)); if (row) openEntityForm('branch', row); return; }
  const branchDelete = event.target.closest('[data-branch-delete]');
  if (branchDelete) { await deleteResource('succursales', branchDelete.dataset.branchDelete, 'cette succursale', () => loadSimpleRows('succursales', 'branch-rows', 6, branchRowMarkup, 'Aucune succursale enregistrée.')); return; }
  const clientEdit = event.target.closest('[data-client-edit]');
  if (clientEdit) { const rows = await apiGet('clients'); const client = rows.find(item => Number(item.client_id) === Number(clientEdit.dataset.clientEdit)); if (client) openEntityForm('client', client); return; }
  const clientDelete = event.target.closest('[data-client-delete]');
  if (clientDelete) { await deleteResource('clients', clientDelete.dataset.clientDelete, 'ce client', () => loadSimpleRows('clients', 'client-rows', 5, clientRowMarkup, 'Aucun client enregistr\u00e9.')); return; }
  const supplierEdit = event.target.closest('[data-supplier-edit]');
  if (supplierEdit) { const rows = await apiGet('fournisseurs'); const supplier = rows.find(item => Number(item.fournisseur_id) === Number(supplierEdit.dataset.supplierEdit)); if (supplier) openEntityForm('supplier', supplier); return; }
  const supplierDelete = event.target.closest('[data-supplier-delete]');
  if (supplierDelete) { await deleteResource('fournisseurs', supplierDelete.dataset.supplierDelete, 'ce fournisseur', loadSupplierRows); return; }
  const roleEdit = event.target.closest('[data-role-edit]');
  if (roleEdit) { const role = roleData.find(item => Number(item.role_id) === Number(roleEdit.dataset.roleEdit)); if (role) openEntityForm('role', role); return; }
  const roleDelete = event.target.closest('[data-role-delete]');
  if (roleDelete) {
    if (!window.confirm('Supprimer ce rôle ? Un rôle encore assigné à des utilisateurs ne pourra pas être supprimé.')) return;
    try {
      const response = await fetch(`../backend/public/auth.php?action=delete-role&id=${encodeURIComponent(roleDelete.dataset.roleDelete)}`, {method:'DELETE', credentials:'include'});
      const result = await readJson(response);
      if (!response.ok || !result.success) throw new Error(result.message || 'Suppression du rôle impossible.');
      if (!result.data.deleted) throw new Error('Rôle introuvable.');
      showToast('Rôle supprimé.'); loadRoleList();
    } catch (error) { showToast(error.message); }
    return;
  }
  const userEdit = event.target.closest('[data-user-edit]');
  if (userEdit) { const user = userData.find(item => Number(item.user_id) === Number(userEdit.dataset.userEdit)); if (user) openEntityForm('user', user); return; }
  const userDelete = event.target.closest('[data-user-delete]');
  if (userDelete) {
    if (!window.confirm('Supprimer cet utilisateur ? Ses ventes ou achats existants peuvent empêcher la suppression.')) return;
    try {
      const response = await fetch(`../backend/public/auth.php?action=delete-user&id=${encodeURIComponent(userDelete.dataset.userDelete)}`, {method:'DELETE', credentials:'include'});
      const result = await readJson(response);
      if (!response.ok || !result.success) throw new Error(result.message || 'Suppression de l’utilisateur impossible.');
      if (!result.data.deleted) throw new Error('Utilisateur introuvable.');
      showToast('Utilisateur supprimé.'); loadUserRows();
    } catch (error) { showToast(error.message); }
    return;
  }
});
document.addEventListener('input', event => {
  if (event.target.matches('[data-report-from],[data-report-to],[data-report-search]')) {
    filterCurrentReport();
    if(currentViewName==='procurement'||(currentViewName==='stock'&&container.querySelector('[data-stock-section].active')?.dataset.stockSection==='procurement')){
      clearTimeout(procurementChartTimer);
      procurementChartTimer=setTimeout(loadProcurementTrends,250);
    }
    if(currentViewName==='sales'){
      clearTimeout(salesChartTimer);
      salesChartTimer=setTimeout(loadSalesTopProducts,250);
    }
    if (currentViewName === 'cash') {
      clearTimeout(cashSearchTimer);
      cashSearchTimer = setTimeout(() => loadCashRows(1, 1, 1), 250);
    }
  }
});
document.addEventListener('change', event => {
  if (event.target.matches('[data-report-kind]')) {
    filterCurrentReport();
  }
  if (event.target.matches('[data-cash-print-select]')) {
    const movementId = Number(event.target.dataset.cashPrintSelect);
    if (event.target.checked) selectedCashMovementReceipts.add(movementId);
    else selectedCashMovementReceipts.delete(movementId);
    syncSelectedCashPrintButton();
  }
  if (event.target.matches('[data-sale-print-select]')) {
    const saleId = Number(event.target.dataset.salePrintSelect);
    if (event.target.checked) selectedSaleInvoices.add(saleId);
    else selectedSaleInvoices.delete(saleId);
    syncSelectedSaleInvoicesButton();
  }
  if (event.target.matches('#accounting-report-type, #accounting-from, #accounting-to, #accounting-currency, #accounting-account')) {
    const printButton = document.querySelector('[data-account-report-print]');
    if (printButton) printButton.disabled = true;
  }
  if (event.target.matches('#accounting-report-type')) {
    toggleAccountingAccountFilter();
  }
  if (event.target.matches('#accounting-from, #accounting-to, #accounting-currency')) {
    loadAccountingEntryRows();
  }
});
document.addEventListener('click', event => {
  const cleanupToggle = event.target.closest('[data-cleanup-toggle]');
  if (!cleanupToggle) return;
  const form = cleanupToggle.closest('.panel')?.querySelector('#company-data-cleanup-form');
  if (!form) return;
  form.hidden = !form.hidden;
  form.style.display = form.hidden ? 'none' : 'grid';
  cleanupToggle.textContent = form.hidden ? 'Nettoyer les données' : 'Fermer';
});
document.addEventListener('submit', async event => {
  const personalThemeForm = event.target.closest('#user-interface-theme-form');
  if (personalThemeForm) {
    event.preventDefault();
    const submitButton = personalThemeForm.querySelector('button[type="submit"]');
    submitButton.disabled = true;
    try {
      const response = await fetch('../backend/public/auth.php?action=user-interface-theme', {
        method:'PUT',
        headers:{'Content-Type':'application/json'},
        credentials:'include',
        body:JSON.stringify({theme_color:personalThemeForm.elements.theme_color.value || null}),
      });
      const result = await readJson(response);
      if (!response.ok || !result.success) throw new Error(result.message || 'Enregistrement de votre couleur impossible.');
      sessionUser.interface_theme = result.data.interface_theme;
      applyEnterpriseTheme(sessionUser.interface_theme || sessionUser.enterprise_theme_color);
      showToast(sessionUser.interface_theme ? 'Votre couleur d’interface est enregistrée.' : 'La couleur par défaut de l’entreprise est appliquée.');
    } catch (error) {
      showToast(error.message);
    } finally {
      submitButton.disabled = false;
    }
    return;
  }
  const form = event.target.closest('#enterprise-theme-form');
  if (!form) return;
  event.preventDefault();
  const submitButton = form.querySelector('button[type="submit"],button:not([type])');
  if (submitButton) submitButton.disabled = true;
  try {
    const response = await fetch('../backend/public/auth.php?action=company-theme', {
      method:'PUT',
      headers:{'Content-Type':'application/json'},
      credentials:'include',
      body:JSON.stringify({theme_color:form.elements.theme_color.value}),
    });
    const result = await readJson(response);
    if (!response.ok || !result.success) throw new Error(result.message || 'Enregistrement du thème impossible.');
    sessionUser.enterprise_theme_color = result.data.theme_color;
    applyEnterpriseTheme(sessionUser.interface_theme || result.data.theme_color);
    showToast('Thème de l’entreprise enregistré.');
  } catch (error) {
    showToast(error.message);
  } finally {
    if (submitButton) submitButton.disabled = false;
  }
});
document.addEventListener('submit', async event => {
  const companySettingsForm = event.target.closest('#company-service-sales-form');
  const branchSettingsForm = event.target.closest('#branch-service-sales-form');
  if (!companySettingsForm && !branchSettingsForm) return;
  event.preventDefault();
  const form = companySettingsForm || branchSettingsForm;
  const checkbox = form.querySelector('input[type="checkbox"]');
  const submitButton = form.querySelector('button[type="submit"],button:not([type])');
  if (submitButton) submitButton.disabled = true;
  try {
    const body = companySettingsForm
      ? {enterprise_enabled:checkbox.checked}
      : {branch_enabled:checkbox.checked};
    const response = await fetch('../backend/public/auth.php?action=service-sales-settings', {
      method:'PUT',
      headers:{'Content-Type':'application/json'},
      credentials:'include',
      body:JSON.stringify(body),
    });
    const result = await readJson(response);
    if (!response.ok || !result.success) throw new Error(result.message || 'Enregistrement du paramètre impossible.');
    const settings = result.data;
    if (companySettingsForm) checkbox.checked = Boolean(settings.enterprise_enabled);
    else checkbox.checked = Boolean(settings.branches?.find(branch => branch.is_current)?.branch_enabled);
    if (currentViewName === 'sales') {
      const button = container.querySelector('[data-new-service-sale]');
      if (button) button.hidden = !hasAccess('creer_ventes')
        || !serviceSalesAllowedForActiveBranch(settings);
    }
    showToast('Paramètre de vente de services enregistré.');
  } catch (error) {
    showToast(error.message);
  } finally {
    if (submitButton) submitButton.disabled = false;
  }
});
document.addEventListener('submit', async event => {
  const cleanupForm = event.target.closest('#company-data-cleanup-form');
  if (cleanupForm) {
    event.preventDefault();
    const values = Object.fromEntries(new FormData(cleanupForm));
    const moduleName = cleanupForm.elements.module.selectedOptions[0]?.textContent || values.module;
    if (!window.confirm(`Supprimer définitivement les données du module « ${moduleName} » du ${values.from} au ${values.to} inclus ? Cette opération est irréversible.`)) return;
    const button = cleanupForm.querySelector('button[type="submit"]');
    button.disabled = true;
    try {
      const response = await fetch('../backend/public/cleanup.php', {method:'POST', headers:{'Content-Type':'application/json'}, credentials:'include', body:JSON.stringify(values)});
      const result = await readJson(response);
      if (!response.ok || !result.success) throw new Error(result.message || 'Nettoyage impossible.');
      showToast(`${Number(result.data?.deleted || 0).toLocaleString('fr-FR')} donnée(s) supprimée(s).`);
      cleanupForm.reset();
    } catch (error) { showToast(error.message); }
    finally { button.disabled = false; }
    return;
  }
  const companyForm = event.target.closest('#company-profile-form');
  if (!companyForm) return;
  event.preventDefault();
  const submitButton = companyForm.querySelector('button[type="submit"],button:not([type])');
  if (submitButton) submitButton.disabled = true;
  try {
    const response = await fetch('../backend/public/auth.php?action=company-profile', {
      method: 'POST',
      credentials: 'include',
      body: new FormData(companyForm)
    });
    const result = await readJson(response);
    if (!response.ok || !result.success) throw new Error(result.message || 'Enregistrement du profil entreprise impossible.');
    sessionUser = result.data;
    document.querySelectorAll('[data-session-enterprise],[data-context-company],[data-enterprise-name],[data-settings-company]').forEach(node => {
      node.textContent = sessionUser.enterprise_name || '—';
    });
    showToast('Profil entreprise enregistré.');
    renderView('settings');
  } catch (error) {
    showToast(error.message);
  } finally {
    if (submitButton) submitButton.disabled = false;
  }
});
document.addEventListener('submit', async event => {
  const profileForm = event.target.closest('#profile-form');
  const passwordForm = event.target.closest('#password-form');
  const printPaperForm = event.target.closest('#print-paper-form');
  if (!profileForm && !passwordForm && !printPaperForm) return;
  event.preventDefault();
  try {
    if (printPaperForm) {
      const response = await fetch('../backend/public/auth.php?action=preferred-print-paper', {
        method: 'PUT',
        headers: {'Content-Type': 'application/json'},
        credentials: 'include',
        body: JSON.stringify(Object.fromEntries(new FormData(printPaperForm)))
      });
      const result = await readJson(response);
      if (!response.ok || !result.success) throw new Error(result.message || 'Enregistrement du format d’impression impossible.');
      sessionUser.preferred_print_paper = result.data.paper;
      showToast('Format d’impression enregistré.');
      return;
    }
    const isProfile = Boolean(profileForm);
    const response = await fetch(`../backend/public/auth.php?action=${isProfile ? 'profile' : 'change-password'}`, {
      method: isProfile ? 'PATCH' : 'POST',
      headers: {'Content-Type': 'application/json'},
      credentials: 'include',
      body: JSON.stringify(Object.fromEntries(new FormData(event.target)))
    });
    const result = await readJson(response);
    if (!response.ok || !result.success) throw new Error(result.message || 'Enregistrement impossible.');
    if (isProfile) {
      sessionUser = result.data;
      await loadSession();
      showToast('Profil mis à jour.');
    } else {
      passwordForm.reset();
      showToast('Mot de passe modifié.');
    }
  } catch (error) { showToast(error.message); }
});
action.addEventListener('click', () => { if (currentViewName === 'stock') openEntityForm('product'); else if (currentViewName === 'users') openEntityForm('user'); else if (currentViewName === 'branches') openEntityForm('branch'); else if (currentViewName === 'clients' && hasAccess('gerer_clients')) openEntityForm('client'); else if (currentViewName === 'procurement') openEntityForm('purchase'); else if (currentViewName === 'sales') openSaleForm(); else if (currentViewName === 'cash') openCashForm(); else if (action.textContent.trim()) showToast(`${action.textContent.trim()} : fenêtre prête à être connectée`); });
document.addEventListener('change', event => {
  const pageSizeSelect = event.target.closest('[data-page-size-key]');
  if (!pageSizeSelect) return;
  const pageSize = Number(pageSizeSelect.value);
  if (!PAGE_SIZE_OPTIONS.includes(pageSize)) return;
  PAGE_SIZE = pageSize;
  localStorage.setItem('alba-stock-page-size', String(pageSize));
  paginationLoaders.get(pageSizeSelect.dataset.pageSizeKey)?.(1);
});
document.addEventListener('click', event => { const pageButton = event.target.closest('[data-page-key]'); if (pageButton && !pageButton.disabled) { const loader = paginationLoaders.get(pageButton.dataset.pageKey); if (loader) loader(Number(pageButton.dataset.page)); return; } if (event.target.closest('[data-create-role]')) openEntityForm('role'); if (event.target.closest('[data-create-category]')) openEntityForm('category'); if (event.target.closest('[data-create-unit]') && sessionUser?.is_company_admin) openUnitManager(); if (event.target.closest('[data-stock-movement-report]')) openStockMovementsReport(); });
document.addEventListener('click', event => { if (event.target.closest('.text-button') && !event.target.closest('[data-product-edit],[data-product-delete],[data-category-edit],[data-category-delete],[data-branch-edit],[data-branch-delete],[data-stock-edit],[data-stock-card],[data-role-edit],[data-role-delete],[data-user-edit],[data-user-delete],[data-stock-section],[data-toggle-categories],[data-create-unit],[data-create-category],[data-create-supplier],[data-create-purchase],[data-supplier-edit],[data-supplier-delete],[data-purchase-voucher],[data-report-action],[data-report-close],[data-bank-form-open],[data-account-create-open],[data-account-edit],[data-account-delete],[data-account-report-print],[data-risk-order-export],[data-risk-transmit],[data-print-selected-sales],#accounting-entry-add-line,#purchase-add-supplier')) showToast('Rapport mis à jour'); });
document.addEventListener('click', event => {
  const stockButton = event.target.closest('[data-stock-edit]');
  if (stockButton) {
    const branchId = document.getElementById('stock-branch').value || sessionUser?.succursale_id;
    if (!branchId) { showToast('Choisissez une succursale pour ajuster son stock.'); return; }
    const productId = Number(stockButton.dataset.stockEdit);
    const stock = stockData.stocks.find(item => Number(item.produit_id) === productId && Number(item.succursale_id) === Number(branchId));
    const product = stockData.products.find(item => Number(item.produit_id) === productId);
    const fractional = Number(product?.quantite_fractionnaire) === 1;
    const unit = stock?.unit_abbreviation || stock?.unit_name || '';
    const nextQuantity = window.prompt(`Nouvelle quantité en stock${unit ? ` (${unit})` : ''} :`, String(stock?.quantity ?? 0));
    if (nextQuantity === null) return;
    if (!(fractional ? /^\d+(?:[.,]\d{1,3})?$/.test(nextQuantity) : /^\d+$/.test(nextQuantity))) { showToast(fractional ? 'Saisissez une quantité positive ou nulle, avec au plus trois décimales.' : 'Saisissez une quantité entière positive ou nulle.'); return; }
    const payload = {produit_id:productId, succursale_id:Number(branchId), operation:'set', quantity:Number(nextQuantity.replace(',', '.')), min_stock_level:Number(stock?.min_stock_level ?? 5)};
    fetch('../backend/public/stock.php', {method:'POST', headers:{'Content-Type':'application/json'}, credentials:'include', body:JSON.stringify(payload)})
      .then(async response => { const result = await readJson(response); if (!response.ok || !result.success) throw new Error(result.message || 'Mise à jour impossible.'); showToast('Stock mis à jour.'); await loadStock(); })
      .catch(error => showToast(error.message));
    return;
  }
  const acceptButton = event.target.closest('[data-accept-request]');
  if (!acceptButton) return;
  const requestId = acceptButton.dataset.acceptRequest;
  const row = document.querySelector(`[data-request-row="${requestId}"]`);
  if (!row) return;
  acceptButton.outerHTML = '<span class="status success">Commande confirmée</span>';
  row.querySelector('td:first-child small').textContent = 'Commande créée';
  showToast(`${requestId} est devenue une commande`);
});
document.getElementById('mobile-menu').addEventListener('click', event => {
  const isOpen = document.getElementById('sidebar').classList.toggle('open');
  event.currentTarget.setAttribute('aria-expanded', String(isOpen));
  event.currentTarget.setAttribute('aria-label', isOpen ? 'Fermer le menu' : 'Ouvrir le menu');
});
window.addEventListener('interface-language-change', async event => {
  renderMobilePrimaryNavigation();
  if (!sessionUser) return;
  try {
    const response = await fetch('../backend/public/auth.php?action=preferred-language', {
      method: 'PUT',
      headers: {'Content-Type': 'application/json'},
      credentials: 'include',
      body: JSON.stringify({language: event.detail.language}),
    });
    const result = await readJson(response);
    if (!response.ok || !result.success) throw new Error(result.message || 'La langue ne peut pas être enregistrée.');
    sessionUser.preferred_language = result.data.language;
  } catch (error) {
    console.error('Enregistrement de la langue impossible.', error);
  }
});
themeButton.addEventListener('click', event => { event.stopPropagation(); const isOpen = themePanel.classList.toggle('open'); themeButton.setAttribute('aria-expanded', isOpen); });
themeChoices.forEach(option => option.addEventListener('click', () => { localStorage.setItem(themeStorageKey, option.dataset.themeChoice); applyTheme(option.dataset.themeChoice); themePanel.classList.remove('open'); themeButton.setAttribute('aria-expanded', 'false'); showToast(`Thème ${option.textContent.trim()} activé`); }));
document.addEventListener('click', event => { if (!event.target.closest('.theme-control')) { themePanel.classList.remove('open'); themeButton.setAttribute('aria-expanded', 'false'); } });
function riskQuantityLabel(value, unit = '') {
  const amount = Number(value || 0).toLocaleString('fr-FR', {maximumFractionDigits:2});
  return `${amount}${unit ? ` ${unit}` : ''}`;
}
function riskDateLabel(value) {
  if (!value) return 'Indéterminée';
  const [year, month, day] = value.split('-').map(Number);
  return new Intl.DateTimeFormat('fr-FR').format(new Date(year, month - 1, day));
}
function riskStatusMarkup(value, label) {
  return `<span class="risk-status risk-status--${escapeHtml(value)}">${escapeHtml(label)}</span>`;
}
function renderRiskStatusRows() {
  const body = container.querySelector('#risk-stock-rows');
  if (!body || !stockRiskData) return;
  const selectedRows = stockRiskData.rows.filter(row => stockRiskSelectedProducts?.has(Number(row.produit_id)));
  const markup = selectedRows.map(row => {
    const riskMarkup = row.risk === 'urgent' ? riskStatusMarkup('urgent', row.critical ? 'Critique' : 'Urgent')
      : row.risk === 'soon' ? riskStatusMarkup('warning', 'Prochainement')
        : riskStatusMarkup('safe', 'Stock suffisant');
    const signals = [!row.is_perishable && riskStatusMarkup('neutral', 'Non périssable'), row.overstock && riskStatusMarkup('neutral', 'Surstock'), row.low_rotation && riskStatusMarkup('warning', 'Faible rotation'), row.near_expiry && riskStatusMarkup('expired', 'Péremption')].filter(Boolean).join(' ');
    const duration = row.days_remaining === null ? 'Données insuffisantes' : `${riskQuantityLabel(row.days_remaining)} j`;
    const supply = row.recommended_quantity > 0 ? `À commander : ${riskQuantityLabel(row.recommended_quantity, row.unit_abbreviation || row.unit_name)}` : 'Aucun besoin estimé';
    return `<tr><td><strong>${escapeHtml(row.sku)}</strong><br>${escapeHtml(row.name)}<br>${signals}</td><td>${escapeHtml(row.branch_name)}</td><td>${riskQuantityLabel(row.stock_available, row.unit_abbreviation || row.unit_name)}<br><small>Après transferts en attente : ${riskQuantityLabel(row.forecast_available_quantity, row.unit_abbreviation || row.unit_name)} · Minimum : ${riskQuantityLabel(row.min_stock_level)}</small></td><td>MAD ${riskQuantityLabel(row.mad)}<br>CMM ${riskQuantityLabel(row.cmm)}</td><td>${duration}</td><td>Entrées : ${riskQuantityLabel(row.pending_quantity, row.unit_abbreviation || row.unit_name)}<br>Sorties : ${riskQuantityLabel(row.pending_transfer_out_quantity, row.unit_abbreviation || row.unit_name)}</td><td>${riskMarkup}</td><td>${escapeHtml(supply)}</td></tr>`;
  }).join('');
  body.innerHTML = markup || '<tr><td class="risk-empty" colspan="8">Aucun produit sélectionné.</td></tr>';
  container.querySelectorAll('[data-risk-forecast-product],[data-risk-expiry-product]').forEach(row => {
    row.hidden = !stockRiskSelectedProducts?.has(Number(row.dataset.riskForecastProduct || row.dataset.riskExpiryProduct));
  });
  const summary = container.querySelector('[data-risk-product-filter-summary]');
  if (summary) summary.textContent = stockRiskSelectedProducts?.size === stockRiskData.rows.length
    ? `Produits affichés : tous (${stockRiskData.rows.length})`
    : `Produits affichés : ${stockRiskSelectedProducts?.size || 0} / ${stockRiskData.rows.length}`;
  const allToggle = container.querySelector('[data-risk-show-all]');
  if (allToggle) {
    allToggle.checked = stockRiskSelectedProducts?.size === stockRiskData.rows.length;
    allToggle.indeterminate = Boolean(stockRiskSelectedProducts?.size && stockRiskSelectedProducts.size < stockRiskData.rows.length);
  }
  container.querySelector('[data-risk-product-count]')?.replaceChildren(document.createTextNode(`${selectedRows.length} produit(s) affiché(s)`));
}
function setupRiskProductFilter() {
  const body = container.querySelector('#risk-stock-rows');
  const tableWrapper = body?.closest('table')?.parentElement;
  if (!tableWrapper || !stockRiskData) return;
  let filter = container.querySelector('[data-risk-product-filter]');
  if (!filter) {
    filter = document.createElement('div');
    filter.className = 'risk-product-filter';
    filter.dataset.riskProductFilter = '';
    filter.innerHTML = '<details><summary data-risk-product-filter-summary>Produits affichés</summary><div class="risk-product-filter-panel"><label class="risk-product-select-all"><input type="checkbox" data-risk-show-all checked> Tout afficher</label><label>Rechercher un produit<input type="search" data-risk-product-search placeholder="Nom ou référence"></label><div class="risk-product-filter-actions"><button type="button" data-risk-select-matches>Sélectionner les résultats</button><button type="button" data-risk-clear-selection>Effacer la sélection</button><small data-risk-search-count></small></div><div class="risk-product-options" data-risk-product-options></div></div></details><small data-risk-product-count></small>';
    tableWrapper.insertAdjacentElement('beforebegin', filter);
    filter.querySelector('[data-risk-product-search]').addEventListener('input', event => {
      stockRiskProductSearch = event.target.value.trim().toLocaleLowerCase();
      const options = [...filter.querySelectorAll('[data-risk-product-option]')];
      options.forEach(option => { option.hidden = !option.textContent.toLocaleLowerCase().includes(stockRiskProductSearch); });
      filter.querySelector('[data-risk-search-count]').textContent = `${options.filter(option => !option.hidden).length} résultat(s)`;
    });
    filter.querySelector('details').addEventListener('toggle', event => { if (event.target.open) filter.querySelector('[data-risk-product-search]').focus(); });
    filter.querySelector('details').addEventListener('keydown', event => {
      if (event.key === 'Escape') { event.currentTarget.open = false; filter.querySelector('[data-risk-product-filter-summary]').focus(); }
    });
  }
  const options = filter.querySelector('[data-risk-product-options]');
  const search = filter.querySelector('[data-risk-product-search]');
  if (search) search.value = stockRiskProductSearch;
  options.innerHTML = stockRiskData.rows.map(row => `<label data-risk-product-option><input type="checkbox" data-risk-product-selection="${Number(row.produit_id)}" ${stockRiskSelectedProducts?.has(Number(row.produit_id)) ? 'checked' : ''}><span>${escapeHtml(row.sku)} · ${escapeHtml(row.name)}</span></label>`).join('');
  const visibleOptions = [...options.querySelectorAll('[data-risk-product-option]')];
  visibleOptions.forEach(option => { option.hidden = !option.textContent.toLocaleLowerCase().includes(stockRiskProductSearch); });
  filter.querySelector('[data-risk-search-count]').textContent = `${visibleOptions.filter(option => !option.hidden).length} résultat(s)`;
  renderRiskStatusRows();
}
function renderRiskTreasury() {
  const target = container.querySelector('#risk-treasury-content');
  if (!target || !stockRiskData) return;
  const heading = container.querySelector('#risk-treasury-panel h2');
  const subtitle = container.querySelector('#risk-treasury-panel .panel-subtitle');
  if (heading) heading.textContent = 'Montant estimé des approvisionnements';
  if (subtitle) subtitle.textContent = 'Estimation des bons sélectionnés, calculée au coût unitaire des produits.';
  const estimates = new Map();
  container.querySelectorAll('[data-risk-selected]:checked').forEach(check => {
    const row = check.closest('[data-risk-product-row]');
    const currency = row.dataset.currency || '';
    const quantity = Number(row.querySelector('[data-risk-quantity]').value || 0);
    const cost = Number(row.querySelector('[data-risk-cost]').value || 0);
    if (currency && quantity > 0) estimates.set(currency, (estimates.get(currency) || 0) + quantity * cost);
  });
  const blocks = [...estimates].map(([currency, amount]) => {
    return `<article class="risk-treasury-item"><strong>Approvisionnement estimé · ${escapeHtml(currency)}</strong><span>Bon sélectionné : ${escapeHtml(moneyCurrencyLabel(amount, currency))}</span></article>`;
  });
  if (!blocks.length) blocks.push('<p class="empty-note">Sélectionnez des produits à commander pour estimer les besoins par monnaie.</p>');
  target.innerHTML = `${blocks.join('')}<p class="risk-treasury-note">Estimation au coût unitaire des produits. Les soldes de caisse ne sont pas consultés ni affichés ici; aucune somme n’est réservée ou débitée.</p>`;
}
function renderRiskOrders(orders) {
  const body = container.querySelector('#risk-order-rows');
  if (!body) return;
  stockRiskOrders = orders || [];
  if (!orders?.length) {
    body.innerHTML = '<tr><td class="risk-empty" colspan="7">Aucun bon prévisionnel enregistré.</td></tr>';
    return;
  }
  body.innerHTML = orders.map(order => {
    const totals = Object.entries(order.estimated_totals || {}).map(([currency, amount]) => moneyCurrencyLabel(amount, currency)).join(' · ') || '—';
    const lines = (order.items || []).map(item => `<li data-risk-order-item data-product-id="${Number(item.produit_id)}"><strong>${escapeHtml(item.sku)} · ${escapeHtml(item.product_name)}</strong> — Stock ${riskQuantityLabel(item.stock_disponible)} · MAD ${riskQuantityLabel(item.mad)} · CMM ${riskQuantityLabel(item.cmm)} · recommandé ${riskQuantityLabel(item.quantite_recommandee)} · fournisseur ${escapeHtml(item.supplier_name || '—')}<label>Commandé <input class="risk-input" type="number" min="${Number(item.quantite_fractionnaire) ? '0.001' : '1'}" step="${Number(item.quantite_fractionnaire) ? '0.001' : '1'}" value="${Number(item.quantite_commande)}" data-risk-order-quantity></label><label>Coût unitaire <input class="risk-input" type="number" min="0" step="0.01" value="${Number(item.unit_cost)}" data-risk-order-cost> ${escapeHtml(item.monais)}</label></li>`).join('');
    const status = order.status === 'DRAFT' ? riskStatusMarkup('warning', 'Brouillon') : order.status === 'TRANSMITTED' ? riskStatusMarkup('safe', 'Transmis') : riskStatusMarkup('neutral', order.status);
    const exportActions = `<button type="button" class="text-button risk-action-button risk-action-button--compact" data-risk-order-export="excel" data-risk-order-id="${Number(order.bon_previsionnel_id)}"><svg class="risk-action-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3h14v18H5zM8 7h8M8 11h3m2 0h3m-8 4h3m2 0h3m-8 4h3m2 0h3"/></svg><span>Exporter Excel</span></button> <button type="button" class="text-button risk-action-button risk-action-button--compact" data-risk-order-export="pdf" data-risk-order-id="${Number(order.bon_previsionnel_id)}"><svg class="risk-action-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h9l4 4v14H6zM14 3v5h5M9 14h2a1.5 1.5 0 0 0 0-3H9v6m5 0v-6h1a3 3 0 0 1 0 6h-1"/></svg><span>Exporter PDF</span></button>`;
    const transmit = order.status === 'DRAFT' && hasAccess('creer_approvisionnements')
      ? `<button type="button" class="text-button risk-action-button risk-action-button--compact" data-risk-order-save="${Number(order.bon_previsionnel_id)}">Enregistrer</button> <button type="button" class="text-button risk-action-button risk-action-button--compact" data-risk-order-delete="${Number(order.bon_previsionnel_id)}">Supprimer</button> <button type="button" class="text-button risk-action-button risk-action-button--compact" data-risk-transmit="${Number(order.bon_previsionnel_id)}"><svg class="risk-action-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 11 21 3l-8 18-2-8zM11 13l5-5"/></svg><span>Transmettre aux approvisionnements</span></button>`
      : '';
    return `<tr data-risk-order-row="${Number(order.bon_previsionnel_id)}"><td><strong>${escapeHtml(order.reference)}</strong><details class="risk-order-details"><summary>Détail (${Number(order.item_count)} produit(s))</summary><ul class="risk-order-lines">${lines}</ul></details></td><td>${escapeHtml(order.branch_name)}</td><td>${escapeHtml(dateLabel(order.created_at))}</td><td>${Number(order.item_count)}</td><td>${escapeHtml(totals)}</td><td>${status}</td><td><div class="risk-order-actions">${exportActions}${transmit}</div></td></tr>`;
  }).join('');
}
function stockRiskOrderExportRows(order) {
  const rows = [
    ['Bon prévisionnel', order.reference],
    ['Succursale', order.branch_name],
    ['Date', dateLabel(order.created_at)],
    ['Statut', order.status === 'DRAFT' ? 'Brouillon' : order.status === 'TRANSMITTED' ? 'Transmis' : order.status],
    [],
    ['Référence produit', 'Désignation', 'Stock disponible', 'MAD', 'CMM', 'Quantité recommandée', 'Quantité commandée', 'Fournisseur', 'Coût unitaire', 'Monnaie', 'Total estimé'],
  ];
  for (const item of order.items || []) {
    const quantity = Number(item.quantite_commande);
    const unitCost = Number(item.unit_cost);
    rows.push([
      item.sku,
      item.product_name,
      item.stock_disponible,
      item.mad,
      item.cmm,
      item.quantite_recommandee,
      quantity,
      item.supplier_name || '',
      unitCost.toFixed(2),
      item.monais,
      (quantity * unitCost).toFixed(2),
    ]);
  }
  for (const [currency, amount] of Object.entries(order.estimated_totals || {})) rows.push(['Total', '', '', '', '', '', '', '', '', currency, Number(amount).toFixed(2)]);
  return rows;
}
async function exportStockRiskOrder(orderId, format) {
  const order = stockRiskOrders.find(item => Number(item.bon_previsionnel_id) === orderId);
  if (!order) {
    showToast('Bon prévisionnel introuvable pour l’export.');
    return;
  }
  const rows = stockRiskOrderExportRows(order);
  const filename = `bon-${String(order.reference).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9-]+/gi, '-').toLowerCase()}`;
  if (format === 'excel') {
    const escapeCell = value => String(value ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    const table = rows.map((row, index) => `<tr>${row.map(cell => index === 5 ? `<th>${escapeCell(cell)}</th>` : `<td>${escapeCell(cell)}</td>`).join('')}</tr>`).join('');
    const documentHtml = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel"><head><meta charset="UTF-8"><!--[if gte mso 9]><xml><x:ExcelWorkbook><x:ExcelWorksheets><x:ExcelWorksheet><x:Name>Bon prévisionnel</x:Name><x:WorksheetOptions><x:DisplayGridlines/></x:WorksheetOptions></x:ExcelWorksheet></x:ExcelWorksheets></x:ExcelWorkbook></xml><![endif]--></head><body><table>${table}</table></body></html>`;
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob(['\ufeff', documentHtml], {type:'application/vnd.ms-excel;charset=utf-8'}));
    link.download = `${filename}.xls`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    return;
  }
  if (format === 'pdf') {
    const response = await fetch('../backend/public/pdf-report.php', {
      method:'POST',
      headers:{'Content-Type':'application/json'},
      credentials:'include',
      body:JSON.stringify({
        title:`Bon prévisionnel ${order.reference}`,
        report_context:'stock-risk',
        succursale_id:stockRiskData?.branch_id || null,
        tables:[
          {headers:['Information', 'Valeur'], rows:rows.slice(0, 4).map(row => row.map(value => String(value ?? '')))},
          {headers:rows[5].map(String), rows:rows.slice(6).filter(row => row.length).map(row => row.map(value => String(value ?? '')))},
        ],
      }),
    });
    if (!response.ok) {
      const result = await readJson(response);
      throw new Error(result.message || 'Export PDF impossible.');
    }
    const link = document.createElement('a');
    link.href = URL.createObjectURL(await response.blob());
    link.download = `${filename}.pdf`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
  }
}
function stockRiskReportTables() {
  const data = stockRiskData;
  const selectedIds = stockRiskSelectedProducts || new Set(data.rows.map(row => Number(row.produit_id)));
  const selectedRows = data.rows.filter(row => selectedIds.has(Number(row.produit_id)));
  const selectedExpiringLots = data.expiring_lots.filter(lot => selectedIds.has(Number(lot.produit_id)) && Number(lot.days_to_expiry) <= Number(data.period_days));
  const riskLabel = row => row.critical ? 'Critique' : row.risk === 'urgent' ? 'Urgent' : row.risk === 'soon' ? 'À surveiller' : 'Suffisant';
  return [
    {
      title: 'Synthèse de la période',
      headers: ['Indicateur', 'Valeur'],
      rows: [
        ['Succursale', data.branches.find(branch => Number(branch.succursale_id) === Number(data.branch_id))?.name || ''],
        ['Période (jours)', String(data.period_days)],
        ['Historique analysé (jours)', String(data.history_days)],
        ['Produits sélectionnés', String(selectedRows.length)],
        ['Risques de rupture', String(selectedRows.filter(row => row.risk !== 'safe').length)],
        ['Stocks critiques', String(selectedRows.filter(row => row.critical).length)],
        ['Produits à réapprovisionner', String(selectedRows.filter(row => Number(row.recommended_quantity) > 0).length)],
        ['Produits avec lot à risque dans la période', String(new Set(selectedExpiringLots.map(lot => Number(lot.produit_id))).size)],
      ],
    },
    {
      title: 'Projections par produit',
      headers: ['Référence', 'Produit', 'Risque', 'Stock disponible', 'Ventes moyennes / jour', 'Demande prévue', 'Quantité servable estimée', 'Vente max / jour avant rupture', 'Stock projeté en fin de période', 'Déficit possible', 'Couverture estimée (jours)', 'Date de rupture estimée'],
      rows: selectedRows.map(row => [row.sku, row.name, riskLabel(row), String(row.forecast_available_quantity), String(row.mad), String(row.projected_demand), String(row.serviceable_quantity), String(row.daily_sell_limit), String(row.projected_ending_stock), String(row.projected_shortage_quantity), row.days_remaining === null ? 'Indéterminé' : String(row.days_remaining), row.estimated_stockout_date || 'Indéterminée']),
    },
    {
      title: 'Péremptions et pertes estimées',
      headers: ['Référence', 'Produit', 'Lot', 'Date d’expiration', 'Jours restants', 'Quantité restante', 'Quantité exposée estimée', 'Perte estimée', 'Monnaie'],
      rows: selectedExpiringLots.map(lot => {
        const product = selectedRows.find(row => Number(row.produit_id) === Number(lot.produit_id));
        const exposedQuantity = Math.max(0, Number(lot.quantity_remaining) - Number(product?.mad || 0) * Math.max(0, Number(lot.days_to_expiry)));
        const loss = exposedQuantity * Number(product?.cost_price || 0);
        return [lot.sku, lot.product_name, String(lot.lot_id), lot.date_expiration, String(lot.days_to_expiry), String(lot.quantity_remaining), String(exposedQuantity), String(loss), product?.currency || ''];
      }),
    },
    {
      title: 'Réapprovisionnements estimés',
      headers: ['Référence', 'Produit', 'Stock', 'MAD', 'CMM', 'Quantité recommandée', 'Coût unitaire estimé', 'Monnaie', 'Montant estimé'],
      rows: selectedRows.filter(row => Number(row.recommended_quantity) > 0).map(row => [row.sku, row.name, String(row.stock_available), String(row.mad), String(row.cmm), String(row.recommended_quantity), String(row.cost_price), row.currency, String(Number(row.recommended_quantity) * Number(row.cost_price))]),
    },
  ];
}
async function exportStockRiskReport(format) {
  if (!stockRiskData) return showToast('Aucune analyse de risque à exporter.');
  const tables = stockRiskReportTables();
  const branchName = stockRiskData.branches.find(branch => Number(branch.succursale_id) === Number(stockRiskData.branch_id))?.name || 'succursale';
  const filename = `rapport-risques-stock-${String(branchName).normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9-]+/gi, '-').toLowerCase()}-${stockRiskData.period_days}-jours`;
  if (format === 'excel') {
    const escapeCell = value => String(value ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    const sections = tables.map(table => `<h2>${escapeCell(table.title)}</h2><table><thead><tr>${table.headers.map(header => `<th>${escapeCell(header)}</th>`).join('')}</tr></thead><tbody>${table.rows.map(row => `<tr>${row.map(cell => `<td>${escapeCell(cell)}</td>`).join('')}</tr>`).join('')}</tbody></table>`).join('');
    const documentHtml = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:x="urn:schemas-microsoft-com:office:excel"><head><meta charset="UTF-8"><style>table{border-collapse:collapse;margin-bottom:20px}th,td{border:1px solid #999;padding:5px;text-align:left}th{background:#e8f5ed}h2{font: bold 16px Arial}</style></head><body>${sections}</body></html>`;
    const link = document.createElement('a');
    link.href = URL.createObjectURL(new Blob(['\ufeff', documentHtml], {type:'application/vnd.ms-excel;charset=utf-8'}));
    link.download = `${filename}.xls`;
    link.click();
    setTimeout(() => URL.revokeObjectURL(link.href), 1000);
    return;
  }
  const response = await fetch('../backend/public/pdf-report.php', {
    method:'POST', headers:{'Content-Type':'application/json'}, credentials:'include',
    body:JSON.stringify({
      title:`Rapport des risques de stock · ${branchName} · ${stockRiskData.period_days} jours`,
      report_context:'stock-risk', succursale_id:stockRiskData.branch_id,
      tables:tables.map(table => ({headers:table.headers, rows:table.rows.map(row => row.map(value => String(value ?? '')))})),
    }),
  });
  if (!response.ok) {
    const result = await readJson(response);
    throw new Error(result.message || 'Export PDF impossible.');
  }
  const link = document.createElement('a');
  link.href = URL.createObjectURL(await response.blob());
  link.download = `${filename}.pdf`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 1000);
}
async function loadStockRiskDashboard() {
  const branchSelect = container.querySelector('#stock-risk-branch');
  if (!branchSelect) return;
  let periodSelect = container.querySelector('#stock-risk-period');
  if (!periodSelect) {
    const filterBar = branchSelect.closest('.filter-bar');
    if (filterBar) {
      const label = document.createElement('label');
      label.textContent = 'Période d’analyse';
      periodSelect = document.createElement('select');
      periodSelect.className = 'select-field';
      periodSelect.id = 'stock-risk-period';
      for (const [days, text] of [[7, '1 semaine'], [14, '2 semaines'], [30, '1 mois'], [60, '2 mois'], [90, '3 mois'], [180, '6 mois'], [365, '12 mois']]) {
        periodSelect.add(new Option(text, String(days)));
      }
      periodSelect.add(new Option('Période personnalisée', 'custom'));
      periodSelect.value = '30';
      label.append(periodSelect);
      const customPeriod = document.createElement('div');
      customPeriod.className = 'risk-custom-period';
      customPeriod.dataset.riskCustomPeriod = '';
      customPeriod.hidden = true;
      customPeriod.innerHTML = '<input type="number" min="1" max="52" value="2" aria-label="Durée personnalisée"><select aria-label="Unité de durée"><option value="weeks">Semaines</option><option value="months">Mois</option></select>';
      periodSelect.addEventListener('change', () => { customPeriod.hidden = periodSelect.value !== 'custom'; });
      customPeriod.querySelector('select').addEventListener('change', event => { customPeriod.querySelector('input').max = event.target.value === 'months' ? '12' : '52'; });
      customPeriod.addEventListener('change', loadStockRiskDashboard);
      filterBar.insertBefore(customPeriod, filterBar.querySelector('[data-risk-refresh]')?.closest('button') || null);
      filterBar.insertBefore(label, filterBar.querySelector('[data-risk-refresh]')?.closest('button') || null);
      const reportActions = document.createElement('div');
      reportActions.className = 'risk-report-actions';
      reportActions.innerHTML = '<button type="button" class="primary-button" data-risk-report-export="excel">Exporter le rapport Excel</button><button type="button" class="primary-button" data-risk-report-export="pdf">Rapport PDF</button>';
      filterBar.insertBefore(reportActions, filterBar.querySelector('[data-risk-refresh]')?.closest('button') || null);
    }
  }
  const requestId = ++stockRiskRequest;
  const params = new URLSearchParams({action:'dashboard'});
  if (branchSelect.value) params.set('succursale_id', branchSelect.value);
  if (periodSelect?.value === 'custom') {
    const customPeriod = container.querySelector('[data-risk-custom-period]');
    const unit = customPeriod?.querySelector('select').value || 'weeks';
    const maximum = unit === 'months' ? 12 : 52;
    const amount = Math.min(maximum, Math.max(1, Number(customPeriod?.querySelector('input').value || 1)));
    customPeriod.querySelector('input').value = String(amount);
    params.set('period_days', String(Math.min(365, Math.ceil(amount * (unit === 'months' ? 30.4375 : 7)))));
  } else if (periodSelect?.value) {
    params.set('period_days', periodSelect.value);
  }
  const rowsTarget = container.querySelector('#risk-stock-rows');
  if (rowsTarget) rowsTarget.innerHTML = '<tr><td colspan="8">Analyse en cours…</td></tr>';
  try {
    const response = await fetch(`../backend/public/stock-risk.php?${params}`, {credentials:'include', cache:'no-store'});
    const result = await readJson(response);
    if (!response.ok || !result.success) throw new Error(result.message || 'Analyse des risques impossible.');
    if (requestId !== stockRiskRequest || currentViewName !== 'stock-risk' || !branchSelect.isConnected) return;
    stockRiskData = result.data;
    const historyDescription = container.querySelector('.filter-bar')?.nextElementSibling;
    if (historyDescription) historyDescription.textContent = `Le MAD/CMM et la projection utilisent les ventes et sorties validées des ${stockRiskData.history_days} derniers jours. Les transferts en attente ajustent le stock prévisionnel sans être comptés comme consommation.`;
    branchSelect.innerHTML = (stockRiskData.branches || []).map(branch => `<option value="${Number(branch.succursale_id)}">${escapeHtml(branch.name)}</option>`).join('');
    branchSelect.value = String(stockRiskData.branch_id);
    const availableProductIds = new Set(stockRiskData.rows.map(row => Number(row.produit_id)));
    stockRiskSelectedProducts = stockRiskSelectedProducts === null
      ? new Set(availableProductIds)
      : new Set([...stockRiskSelectedProducts].filter(productId => availableProductIds.has(productId)));
    setupRiskProductFilter();
    const customPeriod = container.querySelector('[data-risk-custom-period]');
    const projectionPeriodLabel = periodSelect.value === 'custom'
      ? `${customPeriod.querySelector('input').value} ${customPeriod.querySelector('select').value === 'months' ? 'mois' : 'semaines'}`
      : (periodSelect.selectedOptions[0]?.textContent || `${stockRiskData.period_days} jours`);
    const forecastPanel = container.querySelector('[data-risk-forecast]') || document.createElement('section');
    forecastPanel.className = 'panel';
    forecastPanel.dataset.riskForecast = '';
    const forecastRows = stockRiskData.rows.map(row => {
      const unit = row.unit_abbreviation || row.unit_name || '';
      const lossLabel = Number(row.estimated_expiry_loss) > 0
        ? `${moneyCurrencyLabel(row.estimated_expiry_loss, row.currency)} (${riskQuantityLabel(row.estimated_expiry_loss_quantity, unit)} exposés)`
        : 'Aucune perte de péremption estimée';
      const expiryRate = Number(row.expiry_sell_per_day) > 0
        ? `${riskQuantityLabel(row.expiry_sell_per_day, unit)} / jour`
        : '—';
      const stockoutRate = Number(row.daily_sell_limit) > 0
        ? `${riskQuantityLabel(row.daily_sell_limit, unit)} / jour maximum`
        : '0';
      const endingStock = `${riskQuantityLabel(row.projected_ending_stock, unit)} en stock`;
      const serviceable = riskQuantityLabel(row.serviceable_quantity, unit);
      const coverage = row.coverage_days === null ? 'Indéterminée' : `${riskQuantityLabel(row.coverage_days)} jours`;
      const possibleShortage = Number(row.projected_shortage_quantity) > 0 ? riskQuantityLabel(row.projected_shortage_quantity, unit) : 'Aucun';
      const stockoutDate = riskDateLabel(row.estimated_stockout_date);
      const productNature = row.is_perishable ? 'Périssable' : 'Non périssable';
      return `<tr data-risk-forecast-product="${Number(row.produit_id)}"><td><strong>${escapeHtml(row.name)}</strong><br><small>${productNature}</small></td><td>${riskQuantityLabel(row.projected_demand, unit)}</td><td>${escapeHtml(serviceable)}</td><td>${escapeHtml(coverage)}</td><td>${escapeHtml(stockoutRate)}</td><td>${escapeHtml(endingStock)}</td><td>${escapeHtml(possibleShortage)}${Number(row.projected_shortage_quantity) > 0 ? `<br><small>Vers le ${escapeHtml(stockoutDate)}</small>` : ''}</td><td>${escapeHtml(expiryRate)}</td><td>${escapeHtml(lossLabel)}</td></tr>`;
    }).join('');
    forecastPanel.innerHTML = `<div class="panel-header"><div><h2>Projection sur ${escapeHtml(projectionPeriodLabel)}</h2><p class="panel-subtitle">MAD/CMM, couverture estimée du stock, quantité servable, stock final et déficit calculés à partir des sorties validées sur la période sélectionnée. Les produits périssables et non périssables sont analysés.</p></div></div><div style="overflow:auto"><table class="data-table risk-forecast-table"><thead><tr><th>Produit</th><th>Demande prévue</th><th>Quantité servable estimée</th><th>Couverture estimée</th><th>Vente max / jour avant rupture</th><th>Stock final estimé</th><th>Déficit possible</th><th>Pour écouler les lots à risque / jour</th><th>Perte estimée au coût d’achat</th></tr></thead><tbody>${forecastRows || '<tr><td colspan="9">Aucun produit actif.</td></tr>'}</tbody></table></div>`;
    container.querySelector('.risk-summary-grid')?.insertAdjacentElement('afterend', forecastPanel);
    const summary = stockRiskData.summary;
    for (const [id, value] of Object.entries({
      'risk-stockout-count':summary.stockout_risks,
      'risk-critical-count':summary.critical_stock,
      'risk-overstock-count':summary.overstock,
      'risk-expiry-count':summary.near_expiry,
      'risk-rotation-count':summary.low_rotation,
      'risk-order-count':summary.recommended_products,
    })) {
      const node = container.querySelector(`#${id}`);
      if (node) node.textContent = Number(value).toLocaleString('fr-FR');
    }
    const recommendations = stockRiskData.rows.filter(row => Number(row.recommended_quantity) > 0);
    const recommendationBody = container.querySelector('#risk-recommendation-rows');
    recommendationBody.innerHTML = recommendations.length ? recommendations.map(row => `<tr data-risk-product-row data-product-id="${Number(row.produit_id)}" data-currency="${escapeHtml(row.currency)}"><td><input class="risk-checkbox" type="checkbox" data-risk-selected checked aria-label="Inclure ${escapeHtml(row.name)}"></td><td><strong>${escapeHtml(row.sku)}</strong><br>${escapeHtml(row.name)}</td><td>${riskQuantityLabel(row.stock_available, row.unit_abbreviation || row.unit_name)}</td><td>${riskQuantityLabel(row.mad)}</td><td>${riskQuantityLabel(row.cmm)}</td><td>${riskQuantityLabel(row.recommended_quantity, row.unit_abbreviation || row.unit_name)}</td><td><input class="risk-input" type="number" min="${row.quantite_fractionnaire ? '0.001' : '1'}" step="${row.quantite_fractionnaire ? '0.001' : '1'}" value="${Number(row.recommended_quantity)}" data-risk-quantity aria-label="Quantité à commander pour ${escapeHtml(row.name)}"></td><td>${escapeHtml(row.supplier_name || '—')}</td><td><input class="risk-input" type="number" min="0" step="0.01" value="${Number(row.cost_price).toFixed(2)}" data-risk-cost aria-label="Coût estimé pour ${escapeHtml(row.name)}"> ${escapeHtml(row.currency)}</td></tr>`).join('') : '<tr><td class="risk-empty" colspan="9">Aucun approvisionnement proposé pour le moment.</td></tr>';
    const expiryBody = container.querySelector('#risk-expiry-rows');
    expiryBody.innerHTML = stockRiskData.expiring_lots.length ? stockRiskData.expiring_lots.map(lot => `<tr data-risk-expiry-product="${Number(lot.produit_id)}"><td><strong>${escapeHtml(lot.sku)}</strong><br>${escapeHtml(lot.product_name)}</td><td>#${Number(lot.lot_id)}</td><td>${escapeHtml(dateLabel(lot.date_expiration))}</td><td class="${Number(lot.days_to_expiry) < 0 ? 'risk-expiry-overdue' : ''}">${Number(lot.days_to_expiry) < 0 ? `Dépassé de ${Math.abs(Number(lot.days_to_expiry))} j` : `${Number(lot.days_to_expiry)} j`}</td><td>${riskQuantityLabel(lot.quantity_remaining)}</td></tr>`).join('') : '<tr><td class="risk-empty" colspan="5">Aucun lot proche de l’expiration dans les 90 prochains jours.</td></tr>';
    renderRiskStatusRows();
    renderRiskTreasury();
    if (hasAccess('voir_risques_stock') || hasAccess('voir_approvisionnements') || hasAccess('creer_approvisionnements')) {
      const orderParams = new URLSearchParams({action:'orders', succursale_id:String(stockRiskData.branch_id)});
      try {
        const orderResponse = await fetch(`../backend/public/stock-risk.php?${orderParams}`, {credentials:'include', cache:'no-store'});
        const orderResult = await readJson(orderResponse);
        if (!orderResponse.ok || !orderResult.success) throw new Error(orderResult.message || 'Chargement des bons prévisionnels impossible.');
        if (requestId !== stockRiskRequest || currentViewName !== 'stock-risk') return;
        renderRiskOrders(orderResult.data);
      } catch (error) {
        container.querySelector('#risk-order-rows').innerHTML = `<tr><td class="risk-empty" colspan="7">${escapeHtml(error.message)}</td></tr>`;
      }
    } else {
      container.querySelector('#risk-order-rows').innerHTML = '<tr><td class="risk-empty" colspan="7">Votre rôle ne permet pas de consulter les approvisionnements.</td></tr>';
    }
  } catch (error) {
    if (requestId !== stockRiskRequest) return;
    showToast(error.message);
    if (rowsTarget) rowsTarget.innerHTML = `<tr><td class="risk-empty" colspan="8">${escapeHtml(error.message)}</td></tr>`;
  }
}
async function createStockRiskOrder() {
  if (!hasAccess('creer_approvisionnements')) {
    showToast('Votre rôle ne permet pas de créer un bon prévisionnel.');
    return;
  }
  const items = [...container.querySelectorAll('[data-risk-selected]:checked')].map(check => {
    const row = check.closest('[data-risk-product-row]');
    return {
      product_id:Number(row.dataset.productId),
      quantity:Number(row.querySelector('[data-risk-quantity]').value),
      supplier_id:stockRiskData.rows.find(product => Number(product.produit_id) === Number(row.dataset.productId))?.supplier_id || null,
      unit_cost:Number(row.querySelector('[data-risk-cost]').value),
    };
  });
  if (!items.length) {
    showToast('Sélectionnez au moins un produit à commander.');
    return;
  }
  try {
    const response = await fetch('../backend/public/stock-risk.php?action=orders', {
      method:'POST', headers:{'Content-Type':'application/json'}, credentials:'include',
      body:JSON.stringify({succursale_id:Number(container.querySelector('#stock-risk-branch').value), items}),
    });
    const result = await readJson(response);
    if (!response.ok || !result.success) throw new Error(result.message || 'Création du bon prévisionnel impossible.');
    showToast(`Bon ${result.data.reference} enregistré en brouillon.`);
    await loadStockRiskDashboard();
  } catch (error) {
    showToast(error.message);
  }
}
async function transmitStockRiskOrder(orderId) {
  if (!window.confirm('Transmettre ce bon aux approvisionnements ? Les lignes seront créées en attente; le stock ne changera qu’à leur réception.')) return;
  try {
    const response = await fetch('../backend/public/stock-risk.php?action=transmit', {
      method:'POST', headers:{'Content-Type':'application/json'}, credentials:'include',
      body:JSON.stringify({bon_previsionnel_id:orderId}),
    });
    const result = await readJson(response);
    if (!response.ok || !result.success) throw new Error(result.message || 'Transmission du bon impossible.');
    showToast(`${result.data.purchase_count} approvisionnement(s) transmis.`);
    await loadStockRiskDashboard();
  } catch (error) {
    showToast(error.message);
  }
}
async function saveStockRiskOrder(orderId) {
  const row = container.querySelector(`[data-risk-order-row="${orderId}"]`);
  const items = [...(row?.querySelectorAll('[data-risk-order-item]') || [])].map(item => {
    const original = stockRiskOrders.find(order => Number(order.bon_previsionnel_id) === orderId)?.items.find(line => Number(line.produit_id) === Number(item.dataset.productId));
    return {
      product_id:Number(item.dataset.productId),
      quantity:Number(item.querySelector('[data-risk-order-quantity]').value),
      unit_cost:Number(item.querySelector('[data-risk-order-cost]').value),
      supplier_id:original?.fournisseur_id || null,
    };
  });
  try {
    const response = await fetch('../backend/public/stock-risk.php?action=orders', {
      method:'PUT', headers:{'Content-Type':'application/json'}, credentials:'include',
      body:JSON.stringify({bon_previsionnel_id:orderId, items}),
    });
    const result = await readJson(response);
    if (!response.ok || !result.success) throw new Error(result.message || 'Modification du bon impossible.');
    showToast('Bon prévisionnel modifié.');
    await loadStockRiskDashboard();
  } catch (error) {
    showToast(error.message);
  }
}
async function deleteStockRiskOrder(orderId) {
  if (!window.confirm('Supprimer définitivement ce bon brouillon ?')) return;
  try {
    const response = await fetch('../backend/public/stock-risk.php?action=orders', {
      method:'DELETE', headers:{'Content-Type':'application/json'}, credentials:'include',
      body:JSON.stringify({bon_previsionnel_id:orderId}),
    });
    const result = await readJson(response);
    if (!response.ok || !result.success) throw new Error(result.message || 'Suppression du bon impossible.');
    showToast('Bon brouillon supprimé.');
    await loadStockRiskDashboard();
  } catch (error) {
    showToast(error.message);
  }
}
document.addEventListener('change', event => {
  if (event.target.matches('#stock-risk-branch')) { stockRiskSelectedProducts = null; loadStockRiskDashboard(); }
  if (event.target.matches('#stock-risk-period')) loadStockRiskDashboard();
  if (event.target.matches('[data-risk-show-all]')) {
    stockRiskSelectedProducts = event.target.checked ? new Set(stockRiskData?.rows.map(row => Number(row.produit_id)) || []) : new Set();
    container.querySelectorAll('[data-risk-product-selection]').forEach(input => { input.checked = event.target.checked; });
    renderRiskStatusRows();
  }
  if (event.target.matches('[data-risk-product-selection]')) {
    const productId = Number(event.target.dataset.riskProductSelection);
    if (event.target.checked) stockRiskSelectedProducts.add(productId);
    else stockRiskSelectedProducts.delete(productId);
    renderRiskStatusRows();
  }
  if (event.target.matches('[data-risk-selected]')) renderRiskTreasury();
});
document.addEventListener('input', event => {
  if (event.target.matches('[data-risk-quantity],[data-risk-cost]')) renderRiskTreasury();
});
document.addEventListener('click', event => {
  if (event.target.closest('[data-risk-refresh]')) loadStockRiskDashboard();
  if (event.target.closest('[data-risk-select-matches]')) {
    container.querySelectorAll('[data-risk-product-option]:not([hidden]) [data-risk-product-selection]').forEach(input => {
      input.checked = true;
      stockRiskSelectedProducts.add(Number(input.dataset.riskProductSelection));
    });
    renderRiskStatusRows();
  }
  if (event.target.closest('[data-risk-clear-selection]')) {
    stockRiskSelectedProducts = new Set();
    container.querySelectorAll('[data-risk-product-selection],[data-risk-show-all]').forEach(input => { input.checked = false; input.indeterminate = false; });
    renderRiskStatusRows();
  }
  const reportButton = event.target.closest('[data-risk-report-export]');
  if (reportButton) exportStockRiskReport(reportButton.dataset.riskReportExport).catch(error => showToast(error.message));
  if (event.target.closest('[data-risk-create-order]')) createStockRiskOrder();
  const exportButton = event.target.closest('[data-risk-order-export]');
  if (exportButton) {
    exportStockRiskOrder(Number(exportButton.dataset.riskOrderId), exportButton.dataset.riskOrderExport)
      .catch(error => showToast(error.message));
  }
  const transmitButton = event.target.closest('[data-risk-transmit]');
  if (transmitButton) transmitStockRiskOrder(Number(transmitButton.dataset.riskTransmit));
  const saveButton = event.target.closest('[data-risk-order-save]');
  if (saveButton) saveStockRiskOrder(Number(saveButton.dataset.riskOrderSave));
  const deleteButton = event.target.closest('[data-risk-order-delete]');
  if (deleteButton) deleteStockRiskOrder(Number(deleteButton.dataset.riskOrderDelete));
});
setInterval(()=>{if(currentViewName==='cash'&&hasAccess('modifier_caisse'))loadPendingSales();},20000);
setInterval(()=>{if(currentViewName==='stock-risk')loadStockRiskDashboard();},60000);
window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { if ((localStorage.getItem(themeStorageKey) || 'light') === 'auto') applyTheme('auto'); });
window.addEventListener('hashchange', () => renderView(routeFromHash()));
loadTheme();
navigate(routeFromHash(), true);
loadSession();
