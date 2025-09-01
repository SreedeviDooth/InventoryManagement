import { Directive, Input, OnDestroy, OnInit, TemplateRef, ViewContainerRef, inject } from '@angular/core';
import { AuthService } from '@core/services/auth.service';
import { Subscription } from 'rxjs';

@Directive({
  selector: '[hasRole]'
  ,standalone: true
})
export class HasRoleDirective implements OnInit, OnDestroy {
  private viewCreated = false;
  private subscription: Subscription = new Subscription();
  private readonly authService = inject(AuthService);

  @Input('hasRole') roles: string[] | string = [];

  constructor(
    private templateRef: TemplateRef<any>,
    private viewContainer: ViewContainerRef,
  ) {}

  ngOnInit(): void {
    this.subscription.add(
      this.authService.user$.subscribe(() => {
        this.updateView();
      })
    );
    this.updateView();
  }

  ngOnDestroy(): void {
    this.subscription.unsubscribe();
  }

  private updateView(): void {
    const requiredRoles = Array.isArray(this.roles) ? this.roles : [this.roles];
    const canShow = requiredRoles.length === 0 || this.authService.hasAnyRole(requiredRoles);

    if (canShow && !this.viewCreated) {
      this.viewContainer.createEmbeddedView(this.templateRef);
      this.viewCreated = true;
    } else if (!canShow && this.viewCreated) {
      this.viewContainer.clear();
      this.viewCreated = false;
    }
  }
}


