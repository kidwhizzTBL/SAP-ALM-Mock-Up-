/* app.js: Core interactivity for SAP Cloud ALM prototype */

// Application data (mock) loaded from JSON provided
const data = {
  projects: [
    {
      id: "proj-001",
      name: "S/4HANA Cloud Implementation",
      description:
        "Enterprise-wide S/4HANA implementation for manufacturing company",
      industry: "Manufacturing",
      methodology: "SAP Activate",
      status: "Implementation",
      progress: 65,
      startDate: "2025-01-15",
      endDate: "2025-12-15",
      phase: "Realize",
      manager: "Sarah Johnson",
      teamMembers: 12,
      budget: 2500000,
      milestones: [
        { name: "Kickoff", date: "2025-01-15", status: "completed" },
        { name: "Explore Complete", date: "2025-04-15", status: "completed" },
        { name: "Realize Sprint 1", date: "2025-06-15", status: "in_progress" },
        { name: "Go-Live", date: "2025-12-01", status: "planned" }
      ]
    }
  ],
  requirements: [
    {
      id: "REQ-001",
      title: "Custom Invoice Processing Workflow",
      description:
        "Implement custom approval workflow for invoices exceeding $10,000",
      status: "approved",
      priority: "high",
      workstream: "Finance",
      owner: "Michael Chen",
      createdDate: "2025-03-15",
      userStories: ["US-001", "US-002"]
    },
    {
      id: "REQ-002",
      title: "Vendor Master Data Integration",
      description:
        "Real-time synchronization of vendor data with external systems",
      status: "in_progress",
      priority: "medium",
      workstream: "Procurement",
      owner: "Lisa Park",
      createdDate: "2025-04-02",
      userStories: ["US-003"]
    }
  ],
  tasks: [
    {
      id: "TASK-001",
      title: "Configure Invoice Approval Matrix",
      description: "Set up approval levels based on amount thresholds",
      status: "in_progress",
      assignee: "David Wilson",
      priority: "high",
      storyPoints: 5,
      workstream: "Finance",
      dueDate: "2025-08-15",
      requirementId: "REQ-001"
    },
    {
      id: "TASK-002",
      title: "Design Vendor Interface API",
      description: "Create RESTful API for vendor data synchronization",
      status: "todo",
      assignee: "Emma Rodriguez",
      priority: "medium",
      storyPoints: 8,
      workstream: "Procurement",
      dueDate: "2025-08-20",
      requirementId: "REQ-002"
    }
  ],
  testCases: [
    {
      id: "TC-001",
      title: "Invoice Approval Flow - Standard",
      description:
        "Test standard invoice approval for amounts under $10,000",
      status: "passed",
      requirementId: "REQ-001",
      tester: "Anna Thompson",
      executedDate: "2025-07-10"
    },
    {
      id: "TC-002",
      title: "Invoice Approval Flow - High Value",
      description:
        "Test multi-level approval for invoices over $10,000",
      status: "failed",
      requirementId: "REQ-001",
      tester: "Anna Thompson",
      executedDate: "2025-07-12",
      defects: ["DEF-001"]
    }
  ],
  alerts: [
    {
      id: "ALT-001",
      title: "High Memory Usage - App Server",
      severity: "warning",
      system: "S4H-PRD-001",
      timestamp: "2025-07-21T14:30:00Z",
      status: "acknowledged",
      description: "Memory usage at 85% threshold"
    },
    {
      id: "ALT-002",
      title: "Failed IDoc Processing",
      severity: "critical",
      system: "PI-PRD-001",
      timestamp: "2025-07-21T15:45:00Z",
      status: "new",
      description: "Multiple IDocs failed in vendor interface"
    }
  ],
  aiSuggestions: {
    preProject: [
      "Based on manufacturing industry, consider including Supply Chain Planning and Quality Management in scope",
      "For S/4HANA implementations, typical Explore phase should be 8-12 weeks",
      "Recommended team roles: Project Lead, Change Manager, Data Migration Lead, Integration Lead"
    ],
    implementation: [
      "Generate test cases automatically from requirement acceptance criteria",
      "Break down complex requirements into smaller user stories for better agile delivery",
      "Consider impact analysis when modifying core business processes"
    ],
    operations: [
      "Memory spike correlates with daily batch job execution at 2 AM",
      "Interface errors increased 20% after last deployment - investigate recent changes",
      "Recommend increasing monitoring frequency during peak business hours"
    ]
  }
};

/* Helper functions */
function qs(selector, scope = document) {
  return scope.querySelector(selector);
}

function qsa(selector, scope = document) {
  return [...scope.querySelectorAll(selector)];
}

/* Global navigation functions */
function navigateToPhase(phase, tab = null) {
  switchView(phase);
  if (tab && phase === 'implementation') {
    setTimeout(() => switchTab(tab), 100);
  }
}

function switchView(viewId) {
  console.log('Switching to view:', viewId);
  
  // Highlight nav item
  const navItems = qsa(".nav-item");
  navItems.forEach((n) => n.classList.remove("active"));
  const activeNav = qs(`.nav-item[data-phase="${viewId}"]`);
  if (activeNav) {
    activeNav.classList.add("active");
  } else {
    console.warn('Nav item not found for:', viewId);
  }

  // Show view
  const phaseViews = qsa(".phase-view");
  phaseViews.forEach((v) => v.classList.remove("active"));
  const viewEl = qs(`#${viewId}-view`);
  if (viewEl) {
    viewEl.classList.add("active");
    viewEl.classList.add("fade-in");
    setTimeout(() => viewEl.classList.remove("fade-in"), 300);
  } else {
    console.warn('View element not found for:', viewId);
  }
}

function switchTab(tabId) {
  const implView = qs("#implementation-view");
  if (!implView) return;
  
  const tabBtns = qsa(".tab-btn", implView);
  const tabContents = qsa(".tab-content", implView);
  
  tabBtns.forEach((b) => b.classList.remove("active"));
  tabContents.forEach((c) => c.classList.remove("active"));
  
  const activeBtn = qs(`.tab-btn[data-tab="${tabId}"]`, implView);
  const activeContent = qs(`#${tabId}-tab`);
  
  if (activeBtn) activeBtn.classList.add("active");
  if (activeContent) activeContent.classList.add("active");
}

/* Initialize navigation */
function initNavigation() {
  const navItems = qsa(".nav-item");
  
  navItems.forEach((item) => {
    item.addEventListener("click", (e) => {
      e.preventDefault();
      const phase = item.getAttribute("data-phase");
      console.log('Nav item clicked:', phase);
      switchView(phase);
    });
  });
}

/* Initialize phase tabs within Implementation */
function initImplementationTabs() {
  const implView = qs("#implementation-view");
  if (!implView) return;
  
  const tabBtns = qsa(".tab-btn", implView);
  
  tabBtns.forEach((btn) => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const tab = btn.getAttribute("data-tab");
      console.log('Tab clicked:', tab);
      switchTab(tab);
    });
  });
}

/* Simple role selector */
function initRoleSelector() {
  const roleSelect = qs("#userRole");
  if (!roleSelect) return;
  
  roleSelect.addEventListener("change", (e) => {
    const role = e.target.value;
    console.log('Role changed to:', role);
    document.body.setAttribute("data-role", role);
    
    // Show notification of role change
    showNotification(`View switched to ${role === 'governance' ? 'Project Manager' : 'Developer'} perspective`);
  });
}

/* Kanban drag and drop */
function initKanbanDragDrop() {
  const taskCards = qsa(".task-card");
  const taskLists = qsa(".task-list");
  let draggedCard = null;

  taskCards.forEach((card) => {
    card.addEventListener("dragstart", (e) => {
      draggedCard = card;
      card.classList.add("dragging");
      e.dataTransfer.effectAllowed = "move";
      console.log('Started dragging:', card.getAttribute('data-task'));
    });
    
    card.addEventListener("dragend", () => {
      if (draggedCard) {
        draggedCard.classList.remove("dragging");
        console.log('Finished dragging:', draggedCard.getAttribute('data-task'));
        draggedCard = null;
        updateKanbanCounts();
      }
    });
  });

  taskLists.forEach((list) => {
    list.addEventListener("dragover", (e) => {
      e.preventDefault();
      if (!draggedCard) return;
      
      const afterElement = getDragAfterElement(list, e.clientY);
      if (afterElement == null) {
        list.appendChild(draggedCard);
      } else {
        list.insertBefore(draggedCard, afterElement);
      }
    });
  });
}

function getDragAfterElement(container, y) {
  const draggableElements = [...container.querySelectorAll(".task-card:not(.dragging)")];
  let closest = { offset: Number.NEGATIVE_INFINITY, element: null };
  
  draggableElements.forEach((child) => {
    const box = child.getBoundingClientRect();
    const offset = y - box.top - box.height / 2;
    if (offset < 0 && offset > closest.offset) {
      closest = { offset, element: child };
    }
  });
  
  return closest.element;
}

function updateKanbanCounts() {
  qsa(".kanban-column").forEach((col) => {
    const countSpan = qs(".task-count", col);
    const list = qs(".task-list", col);
    if (countSpan && list) {
      const count = list.children.length;
      countSpan.textContent = count;
      console.log('Updated count for column:', count);
    }
  });
}

/* AI Assistant Logic */
const aiAssistant = qs("#ai-assistant");
const aiTrigger = qs(".ai-trigger");
const aiCloseBtn = qs(".ai-close");
const aiInputField = qs("#ai-input-field");
const aiSendBtn = qs("#ai-send-btn");
const aiMessages = qs("#ai-messages");

function toggleAIAssistant() {
  console.log('Toggling AI assistant');
  if (aiAssistant) {
    aiAssistant.classList.toggle("open");
    if (aiAssistant.classList.contains("open")) {
      if (aiInputField) aiInputField.focus();
    }
  }
}

function openAIAssistant() {
  console.log('Opening AI assistant');
  if (aiAssistant) {
    aiAssistant.classList.add("open");
    if (aiInputField) aiInputField.focus();
  }
}

function closeAIAssistant() {
  console.log('Closing AI assistant');
  if (aiAssistant) {
    aiAssistant.classList.remove("open");
  }
}

function initAIAssistant() {
  if (aiTrigger) {
    aiTrigger.addEventListener("click", (e) => {
      e.preventDefault();
      toggleAIAssistant();
    });
  }
  
  if (aiCloseBtn) {
    aiCloseBtn.addEventListener("click", (e) => {
      e.preventDefault();
      closeAIAssistant();
    });
  }
  
  if (aiSendBtn) {
    aiSendBtn.addEventListener("click", (e) => {
      e.preventDefault();
      sendAIMessage();
    });
  }
  
  if (aiInputField) {
    aiInputField.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        sendAIMessage();
      }
    });
  }
}

function sendAIMessage() {
  const text = aiInputField?.value?.trim();
  if (!text || !aiMessages) return;
  
  console.log('Sending AI message:', text);
  addAIMessage("user", text);
  aiInputField.value = "";
  
  // Show typing indicator
  const typingMsg = addAIMessage("assistant", "🤖 Thinking...");
  
  // Simulated AI response based on phase context
  setTimeout(() => {
    // Remove typing indicator
    if (typingMsg) typingMsg.remove();
    
    const contextPhase = getCurrentPhase();
    const suggestions = data.aiSuggestions[contextPhase] || [
      "I'm here to help with your SAP ALM project! Ask me about requirements, testing, or system monitoring."
    ];
    
    let response;
    
    // Basic keyword matching for more relevant responses
    const lowerText = text.toLowerCase();
    if (lowerText.includes('requirement') || lowerText.includes('spec')) {
      response = "I can help generate requirements based on your business processes. For example, I can suggest breaking down complex workflows into manageable user stories with clear acceptance criteria.";
    } else if (lowerText.includes('test') || lowerText.includes('quality')) {
      response = "For testing, I recommend generating test cases automatically from requirements. This ensures comprehensive coverage and reduces manual effort. Would you like me to create a test case template?";
    } else if (lowerText.includes('error') || lowerText.includes('issue') || lowerText.includes('problem')) {
      response = "I can help analyze system issues. Based on current monitoring data, I notice memory usage spikes correlate with batch job execution. Consider scheduling jobs during off-peak hours.";
    } else {
      response = suggestions[Math.floor(Math.random() * suggestions.length)];
    }
    
    addAIMessage("assistant", response);
  }, 1000 + Math.random() * 1000);
}

function addAIMessage(type, text) {
  if (!aiMessages) return null;
  
  const msg = document.createElement("div");
  msg.classList.add("ai-message", type, "fade-in");
  msg.innerHTML = `
    <div class="message-avatar">${type === "user" ? "👤" : "🤖"}</div>
    <div class="message-content"><p>${text}</p></div>
  `;
  
  aiMessages.appendChild(msg);
  aiMessages.scrollTop = aiMessages.scrollHeight;
  
  return msg;
}

function getCurrentPhase() {
  const phaseViews = qsa(".phase-view");
  const activeView = Array.from(phaseViews).find((v) => v.classList.contains("active"));
  
  if (!activeView) return "implementation";
  if (activeView.id.includes("pre-project")) return "preProject";
  if (activeView.id.includes("implementation")) return "implementation";
  if (activeView.id.includes("operations")) return "operations";
  return "implementation";
}

/* Theme Toggle */
function initThemeToggle() {
  const themeToggle = qs(".theme-toggle");
  let isHighContrast = false;
  
  if (themeToggle) {
    themeToggle.addEventListener("click", (e) => {
      e.preventDefault();
      isHighContrast = !isHighContrast;
      document.documentElement.setAttribute(
        "data-theme",
        isHighContrast ? "high-contrast" : "default"
      );
      
      showNotification(`Switched to ${isHighContrast ? 'high contrast' : 'default'} theme`);
    });
  }
}

/* Quick Actions */
function initQuickActions() {
  // Make quick action functions globally available
  window.navigateToPhase = navigateToPhase;
  window.openAIAssistant = openAIAssistant;
}

/* Notifications */
function showNotification(message, type = 'info') {
  const notification = document.createElement('div');
  notification.className = `notification notification-${type}`;
  notification.style.cssText = `
    position: fixed;
    top: 80px;
    right: 20px;
    background: var(--color-primary);
    color: white;
    padding: 12px 20px;
    border-radius: 8px;
    box-shadow: var(--shadow-elevation-2);
    z-index: 1002;
    font-size: 14px;
    max-width: 300px;
  `;
  notification.textContent = message;
  
  document.body.appendChild(notification);
  
  setTimeout(() => {
    notification.style.opacity = '0';
    notification.style.transform = 'translateX(100%)';
    setTimeout(() => {
      if (notification.parentNode) {
        notification.parentNode.removeChild(notification);
      }
    }, 300);
  }, 3000);
}

/* Alert interactions */
function initAlertActions() {
  qsa('.alert-actions button').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const action = btn.textContent.trim();
      const alertItem = btn.closest('.alert-item');
      
      if (action === 'Acknowledge') {
        alertItem.classList.remove('critical');
        alertItem.classList.add('warning');
        const status = qs('.alert-status', alertItem);
        if (status) {
          status.textContent = 'Acknowledged';
          status.classList.remove('new');
          status.classList.add('acknowledged');
        }
        btn.textContent = 'Create Incident';
        showNotification('Alert acknowledged successfully');
      } else if (action === 'Create Incident') {
        showNotification('Incident INC-001 created for this alert');
      }
    });
  });
}

/* Initialize everything when DOM is loaded */
function initializeApp() {
  console.log('Initializing SAP Cloud ALM application...');
  
  // Initialize all components
  initNavigation();
  initImplementationTabs();
  initRoleSelector();
  initKanbanDragDrop();
  initAIAssistant();
  initThemeToggle();
  initQuickActions();
  initAlertActions();
  
  // Set initial view
  switchView("dashboard");
  
  // Update kanban counts
  updateKanbanCounts();
  
  console.log('SAP Cloud ALM application initialized successfully');
}

/* Keyboard shortcuts */
window.addEventListener("keydown", (e) => {
  // Alt + N for navigation focus
  if (e.altKey && e.key.toLowerCase() === 'n') {
    e.preventDefault();
    const nav = qs(".main-nav");
    if (nav) {
      const firstNavItem = qs('.nav-item', nav);
      if (firstNavItem) firstNavItem.focus();
    }
  }
  
  // Escape to close AI assistant
  if (e.key === 'Escape') {
    closeAIAssistant();
  }
});

/* Initialize when DOM is ready */
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initializeApp);
} else {
  initializeApp();
}