# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.3.0] - 2025-07-08

### Added
- Recipe service implementation with full CRUD operations
- Recipe data model with TypeScript interfaces
- Recipe service unit tests with comprehensive test coverage
- Recipe management functionality to dashboard

### Technical Implementation
- `src/app/shared/models/recipes.model.ts` - Recipe data models and interfaces
- `src/app/shared/services/recipes.service.ts` - Recipe service with HTTP operations
- `src/app/shared/services/recipes.service.spec.ts` - Unit tests for recipe service
- Updated dashboard component to integrate recipe functionality

## [1.2.0] - 2025-01-08

### Added
- Complete standalone application migration with `bootstrapApplication()`
- Lazy loading routes with `loadComponent` for optimal performance
- Code splitting for Dashboard and Timesheet components

### Changed
- Migrated from NgModule to fully standalone application architecture
- Updated routing to use modern `loadComponent: () => import()` pattern
- Moved providers from AppModule to `bootstrapApplication` configuration
- Completely removed AppModule dependency

### Performance
- Bundle optimization with component chunks (472 bytes dashboard, 101 bytes timesheet)
- Improved tree shaking with standalone components
- Reduced initial bundle size with deferred component loading

## [1.1.0] - 2025-01-08

### Added
- Standalone components migration aligned with Angular 20 best practices
- Barrel export system for shared components (`shared/index.ts`)
- Clean architectural separation with `pages/` folder structure

### Changed
- Migrated entire SharedModule to standalone components (8 components)
- Reorganized folder structure: `features/` → `pages/`
- Updated all routing and module references

### Fixed
- ModalService filter logic bug (incorrect modal removal)
- Memory leak in UiCalendarComponent with proper subscription cleanup
- Typo in EventPeriod interface (`eventPerion` → `eventPeriod`)

### Removed
- SharedModule dependency
- Obsolete module imports

## [1.0.0] - 2025-01-08

### Added
- Initial project setup with Angular 20
- Nx workspace support
- NG Zorro UI library integration
- General application layout

### Dependencies
- Angular 20.0.6
- Angular Material 20.0.5
- NG Zorro Ant Design 20.0.0
- RxJS 7.8.1
- TypeScript 5.8.3
- Tailwind CSS 3.4.17

---

## Release Types

- **Added** for new features
- **Changed** for changes in existing functionality
- **Deprecated** for soon-to-be removed features
- **Removed** for now removed features
- **Fixed** for any bug fixes
- **Security** for vulnerability fixes
- **Performance** for performance improvements