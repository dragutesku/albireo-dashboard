# Recipe Dashboard Releases

## 🆕 Release 1.5.0 - Recipe Delete Functionality & Service Optimization
*Current Release*

### ✨ New Features
- **Delete Recipe Button**: Added delete buttons to recipe cards with confirmation popup
- **Confirmation Dialog**: Integrated Ng-Zorro popconfirm for safe recipe deletion
- **Recipe State Management**: Real-time removal of deleted recipes from UI

### 🔧 Service Architecture Improvements
- **HTTP Service Refactor**: Removed subscriptions from service layer (better practice)
- **Observable Pattern**: Services now return observables for component consumption
- **Memory Leak Prevention**: Implemented proper unsubscribe patterns with `takeUntil`
- **State Separation**: Separated HTTP operations from local state management

### 🐛 Bugs
- **Multiple Delete Triggers**: F
- **Service Subscription Anti-pattern**:
- **Null Reference Error**: 
- **Event Propagation**: Prevented card navigation when clicking delete button

### 🛡️ Code Quality
- **Component Lifecycle**: Added `OnDestroy` implementation with proper cleanup
- **Duplicate Operation Prevention**: Added guards to prevent simultaneous delete operations
- **Error Handling**: Enhanced error logging and user feedback
- **TypeScript Safety**: Improved null checks and type safety

---

## Release 1.4.0 - Enhanced Recipe Form & Navigation

### ✨ New Features
- **Form Validation**: Added Ng-Zorro reactive form validation with visual feedback
- **Recipe Navigation**: Click-to-navigate from recipe cards to detailed views
- **Enhanced Labels**: Bold labels for better form readability
- **Button Types**: Fixed form submission bugs with proper button types

### 🔧 Improvements
- Recipe service now includes `loadRecipe(id)` method for individual recipes
- Template variables implemented for cleaner recipe detail displays
- Form validation triggers on submission attempt
- Proper error messages for each form field

### 🐛 Bug Fixes
- Fixed accidental form submission when adding ingredients/instructions
- Resolved form field naming inconsistencies

---

## Release 1.3.1 - Recipe Form Foundation
### Features Added
- Recipe creation form with title, description, prep/cook time
- Ingredient modal for adding whole ingredients or parts
- Measurement units (grams, cups, tablespoons, etc.)
- Dynamic instruction steps
- Form submission with validation

---

## Release 1.3.0 - Recipe Management System
### Major Features
- **🍳 Complete Recipe Module** with routing (`/recipes`, `/recipes/all`, `/recipes/new`, `/recipes/:id`)
- **📋 Recipe Grid View** with card-based layout using Ng-Zorro
- **➕ Recipe Creation Form** with reactive validation
- **🔧 HTTP Service** with signals for state management
- **📊 Data Models** for recipes, ingredients, and instructions

### Technical Highlights
- Standalone components with lazy loading
- Signal-based reactive state management
- Comprehensive error handling
- TypeScript interfaces for type safety

---

## Release 1.2.0 - Standalone Application Migration
### Architecture Changes
- **⚡ Bootstrapped Standalone App** - Migrated from NgModule to `bootstrapApplication()`
- **🚀 Lazy Loading** - Components load on-demand for better performance
- **📦 Code Splitting** - Dashboard and Timesheet in separate chunks

### Performance Gains
- Reduced initial bundle size
- Better tree-shaking
- Improved load times

---

## Release 1.1.0 - Modernization & Standalone Components
### Key Changes
- **🚀 Migrated to Standalone Components** - Future-ready Angular architecture
- **📁 Restructured Folders** - `features/` → `pages/` for better organization
- **📦 Barrel Exports** - Clean imports via `shared/index.ts`

### Bug Fixes
- Fixed ModalService filter logic
- Fixed memory leak in UiCalendarComponent
- Fixed EventPeriod interface typo

---

## Release 1.0.0 - Foundation
### Initial Setup
- Angular 20 upgrade
- Nx workspace integration
- Ng-Zorro UI library
- Basic application layout