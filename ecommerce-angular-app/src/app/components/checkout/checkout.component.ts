import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { OrderService } from '../../core/services/order.service';
import { CartService } from '../../core/services/cart.service';
import { PaymentService } from '../../core/services/payment.service';
import { Router } from '@angular/router';
import { Order } from '../../models/order.model'; // Make sure this import exists
import { Payment } from '@app/models/payment.model';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css']
})
export class CheckoutComponent {
  checkoutForm: FormGroup;
  cartItems: any[] = [];
  totalAmount: number = 0;

  constructor(
    private fb: FormBuilder,
    private orderService: OrderService,
    private cartService: CartService,
    private paymentService: PaymentService,
    private router: Router
  ) {
    this.checkoutForm = this.fb.group({
      shippingAddress: ['', Validators.required],
      paymentMethod: ['', Validators.required]
    });
  }

  ngOnInit() {
    this.loadCartItems();
  }

  loadCartItems() {
    this.cartService.getCart().subscribe((items: any) => {
      this.cartItems = items;
      this.calculateTotal();
    });
  }

  calculateTotal() {
    this.totalAmount = this.cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }

  onSubmit() {
    if (this.checkoutForm.valid) {
      const orderData: Order = {
        items: this.cartItems,
        shippingAddress: this.checkoutForm.value.shippingAddress,
        totalAmount: this.totalAmount,
        userId: 'currentUserId', // Replace with actual user ID
        status: "pending", // as "pending"
        paymentStatus: "unpaid", // as "unpaid"
        createdAt: new Date(),
        updatedAt: new Date()
      };

      this.orderService.createOrder(orderData).subscribe((order: any) => {
        this.processPayment(order.id);
      });
    }
  }

  processPayment(orderId: string) {
    const paymentData: Payment = {
      orderId: orderId,
      paymentMethod: this.checkoutForm.value.paymentMethod,
      amount: this.totalAmount,
      userId: 'currentUserId', // Replace with actual user ID
      paymentDate: new Date(),
      status: "pending" // or "completed", "failed", etc. as per your model
    };

    this.paymentService.createPayment(paymentData).subscribe(() => {
      this.router.navigate(['/order-history']);
    });
  }
}