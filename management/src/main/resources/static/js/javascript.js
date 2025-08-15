
    /***********************
     * Modules & Submodules
     ***********************/
    const MODULES = {
      "Dashboard": [
        {id:'overview', label:'System Overview'},
        {id:'stats', label:'Statistics'},
        {id:'activities', label:'Recent Activities'},
        {id:'notifications', label:'Notifications'}
      ],
      "Library Management": [
        {id:'lib_reg', label:'Library Registration'},
        {id:'lib_update', label:'Update Library'},
        {id:'lib_subscription', label:'Library Subscription'},
        {id:'lib_view', label:'View Library Data'},
        {id:'lib_docs', label:'Library Documents'}
      ],
      "Subscription Management": [
        {id:'create_plan', label:'Add Subscription Plan'},
        {id:'edit_plan', label:'Edit Subscription Plan'},
        {id:'view_plans', label:'View All Plans'},
        {id:'assign_plan', label:'Assign Plan to Library'},
        {id:'expiring', label:'Expiring Soon'}
      ],
      "Payment": [
        {id:'all_payments', label:"All Libraries' Payments"},
        {id:'history', label:'Payment History by Library'},
        {id:'pending', label:'Pending Payment Approvals'},
        {id:'manual', label:'Add Manual Payment'},
        {id:'payment_reports', label:'Payment Reports'}
      ],
      "Report": [
        {id:'lib_reports', label:'Library-wise Reports'},
        {id:'subscription_reports', label:'Subscription Reports'},
        {id:'payment_reports2', label:'Payment Reports'},
        {id:'tax_reports', label:'Tax / GST Reports'},
        {id:'export', label:'Export Reports'}
      ],
      "Configuration": [
        {id:'sys_settings', label:'System Settings'},
        {id:'branding', label:'Logo & Branding'},
        {id:'roles', label:'User Roles & Permissions'},
        {id:'templates', label:'Email / SMS Templates'},
        {id:'backup', label:'Backup & Restore'}
      ]
    };

    /***********************
     * Render module buttons
     ***********************/
    const modulesContainer = document.getElementById('modulesContainer');
    let activeModule = 'Dashboard';

    function renderModules(){
      modulesContainer.innerHTML = '';
      Object.keys(MODULES).forEach((m, idx) => {
        const btn = document.createElement('button');
        btn.className = 'module-btn ' + (m===activeModule ? 'active' : '');
        btn.innerHTML = `<i class="bi bi-grid-3x3-gap-fill"></i> ${m}`;
        btn.onclick = () => switchModule(m);
        modulesContainer.appendChild(btn);
      });
    }

    /***********************
     * Sidebar rendering
     ***********************/
    const sidebarLinks = document.getElementById('sidebarLinks');
    const mobileSidebarLinks = document.getElementById('mobileSidebarLinks');

    function renderSidebar(moduleName){
      const items = MODULES[moduleName] || [];
      [sidebarLinks, mobileSidebarLinks].forEach(container => {
        container.innerHTML = '';
        items.forEach((it, idx) => {
          const a = document.createElement('a');
          a.href = 'javascript:void(0)';
          a.className = idx===0 ? 'active' : '';
          a.innerHTML = `<i class="bi bi-chevron-right"></i> ${it.label}`;
          a.onclick = () => selectSubmodule(moduleName, it);
          container.appendChild(a);
        });
      });
    }

    /***********************
     * Page content rendering
     ***********************/
    const pageContent = document.getElementById('pageContent');

   function selectSubmodule(moduleName, submodule) {
     // Update active link style
     Array.from(sidebarLinks.children).forEach(a => a.classList.remove('active'));
     Array.from(mobileSidebarLinks.children).forEach(a => a.classList.remove('active'));
     [...sidebarLinks.children].find(a => a.textContent.trim() === submodule.label)?.classList.add('active');
     [...mobileSidebarLinks.children].find(a => a.textContent.trim() === submodule.label)?.classList.add('active');

     // URL encode karna zaroori h kyunki moduleName me space ho sakta h
     const url = `/loadContent?module=${encodeURIComponent(moduleName)}&submodule=${encodeURIComponent(submodule.id)}`;

     fetch(url)
       .then(response => {
         if (!response.ok) throw new Error("Network response was not ok");
         return response.text();
       })
       .then(html => {
         pageContent.innerHTML = html;
       })
       .catch(err => {
         pageContent.innerHTML = `<div class="alert alert-danger">Error loading content</div>`;
         console.error(err);
       });

     closeMobileDrawer();
   }

    function buildContent(moduleName, submodule){
         // Generic template for other submodules
      return `
        <div class="page-head">
          <div>
            <h4 class="mb-1">${moduleName} — ${submodule.label}</h4>
            <div class="small-muted">Manage ${submodule.label.toLowerCase()} here.</div>
          </div>
          <div class="quick-actions">
            <button class="btn btn-outline-primary btn-sm"><i class="bi bi-plus"></i> Create</button>
            <button class="btn btn-success btn-sm"><i class="bi bi-filter"></i> Filter</button>
          </div>
        </div>

        <div class="card-3d p-3">
          <h6>${submodule.label} List</h6>
          <div class="small-muted mb-2">Sample table — replace with API-driven data table.</div>
          <div style="overflow:auto">
            <table class="table table-borderless">
              <thead>
                <tr class="small-muted">
                  <th>#</th><th>Name</th><th>Library</th><th>Status</th><th>Action</th>
                </tr>
              </thead>
              <tbody>
                <tr><td>1</td><td>Sample Item 1</td><td>City Library</td><td><span class="badge bg-success">Active</span></td><td><button class="btn btn-sm btn-outline-primary">View</button></td></tr>
                <tr><td>2</td><td>Sample Item 2</td><td>Knowledge Hub</td><td><span class="badge bg-warning">Pending</span></td><td><button class="btn btn-sm btn-outline-primary">View</button></td></tr>
                <tr><td>3</td><td>Sample Item 3</td><td>Study Point</td><td><span class="badge bg-danger">Expired</span></td><td><button class="btn btn-sm btn-outline-primary">View</button></td></tr>
              </tbody>
            </table>
          </div>
        </div>
      `;
    }

    /***********************
     * Switch module
     ***********************/
    function switchModule(moduleName){
      activeModule = moduleName;
      // update active class on module buttons
      Array.from(modulesContainer.children).forEach(btn=>{
        btn.classList.toggle('active', btn.textContent.trim()===moduleName);
      });
      // render sidebar and auto-click first submodule
      renderSidebar(moduleName);
      const first = MODULES[moduleName] && MODULES[moduleName][0];
      if(first) selectSubmodule(moduleName, first);
    }

    /***********************
     * Mobile drawer handlers
     ***********************/
    const mobileDrawer = document.getElementById('mobileDrawer');
    const openDrawerBtn = document.getElementById('openDrawerBtn');
    const closeDrawerBtn = document.getElementById('closeDrawerBtn');

    function openMobileDrawer(){ mobileDrawer.style.display='block'; }
    function closeMobileDrawer(){ mobileDrawer.style.display='none'; }
    openDrawerBtn?.addEventListener('click', openMobileDrawer);
    closeDrawerBtn?.addEventListener('click', closeMobileDrawer);
    // close when clicking outside panel
    mobileDrawer.addEventListener('click', (e)=>{ if(e.target === mobileDrawer) closeMobileDrawer(); });

    /***********************
     * Init
     ***********************/
    renderModules();
    switchModule(activeModule);

    // accessibility: keyboard escape to close drawer
    window.addEventListener('keydown', (e)=>{ if(e.key === 'Escape') closeMobileDrawer(); });


