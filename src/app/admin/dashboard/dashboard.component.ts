import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { UserService } from '../../../service/user.service';
import { CurrencyPipe, DecimalPipe, NgForOf, NgIf } from '@angular/common';
import { OrderService } from '../../../service/order.service';
import { BookService } from '../../../service/book.service';
import { ChartjsComponent } from '@coreui/angular-chartjs';
import { InvoiceService } from '../../../service/invoice.service';
import { ChartData } from 'chart.js';
@Component({
  selector: 'admin-dashboard',
  imports: [RouterLink, CurrencyPipe, DecimalPipe, NgForOf, NgIf, ChartjsComponent],
  standalone: true,
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css',
})
export class AdminDashboardComponent implements OnInit {
  numberOfUsers: number = 0;
  revenue: number = 0;
  orders: number = 0;
  booksActive: number = 0;
  currentMonth: number = new Date().getMonth() + 1;
  currentYear: number = new Date().getFullYear();
  bookBestSelling: {
    bookId: string;
    title: string;
    totalSold: number;
  }[] = [];
  revenueLastDay:{
    order_date: string,
    total_revenue: number,
  }[] = [];
  readonly #destroyRef = inject(DestroyRef);
  #timeoutID: ReturnType<typeof setTimeout> | undefined = undefined;
  userService = inject(UserService);
  invoiceService = inject(InvoiceService);
  orderService = inject(OrderService);
  bookService = inject(BookService);

  
  revenueByMonthMock = [
    { month: 'Jan', revenue: 32000000 },
    { month: 'Feb', revenue: 28000000 },
    { month: 'Mar', revenue: 35000000 },
    { month: 'Apr', revenue: 30000000 },
    { month: 'May', revenue: 42000000 },
    { month: 'Jun', revenue: 38000000 },
    { month: 'Jul', revenue: 38000000 },
    { month: 'Aug', revenue: 38000000 },
  ];

  revenueByOrderStatusMock = [
    { status: 'COMPLETED', revenue: 85000000 },
    { status: 'CANCELLED', revenue: 12000000 },
    { status: 'REFUNDED', revenue: 5000000 },
  ];

  pieChartData: ChartData = {
    labels: ['VueJs', 'EmberJs', 'ReactJs', 'Angular'],
    datasets: [
      {
        backgroundColor: ['#41B883', '#E46651', '#00D8FF', '#DD1B16'],
        data: [40, 20, 80, 10]
      }
    ]
  };

  labels = this.revenueLastDay.map((d) => d.order_date);
  data = this.revenueLastDay.map((d) => d.total_revenue);

  lablesMonth = this.revenueByMonthMock.map((d) => d.month);
  dataMonth = this.revenueByMonthMock.map((d) => d.revenue);

  chartData = {
    labels: this.labels,
    datasets: [
      {
        label: 'Doanh thu (VND)',
        data: this.data,
      },
    ],
  };

  chartDateMonth = {
    labels: this.lablesMonth,
    datasets: [
      {
        label: 'Doanh thu (VND)',
        data: this.dataMonth,
      },
    ],
  };

  lineChartData: ChartData = {
    labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
    datasets: [
      {
        label: 'My First dataset',
        backgroundColor: 'rgba(220, 220, 220, 0.2)',
        borderColor: 'rgba(220, 220, 220, 1)',
        pointBackgroundColor: 'rgba(220, 220, 220, 1)',
        pointBorderColor: '#fff',
        data: [40, 20, 12, 39, 10, 80, 40]
      },
      {
        label: 'My Second dataset',
        backgroundColor: 'rgba(151, 187, 205, 0.2)',
        borderColor: 'rgba(151, 187, 205, 1)',
        pointBackgroundColor: 'rgba(151, 187, 205, 1)',
        pointBorderColor: '#fff',
        data: [50, 12, 28, 29, 7, 25, 60]
      }
    ]
  };

  handleChartRef($chartRef: any) {
    if ($chartRef) {
      console.log('handleChartRef', $chartRef);
      this.#timeoutID = setTimeout(() => {
        this.lineChartData?.labels?.push('August');
        this.lineChartData?.datasets[0].data.push(60);
        this.lineChartData?.datasets[1].data.push(20);
        $chartRef?.update();
        this.#timeoutID = undefined;
      }, 3000);
    }
  }

  constructor() {
    this.#destroyRef.onDestroy(() => {
      clearTimeout(this.#timeoutID);
    });
  }

  ngOnInit(): void {
    this.userService.getNumberOfUsers().subscribe((data) => {
      this.numberOfUsers = data.data;
    });

    this.invoiceService.getTotalRevenue().subscribe((data) => {
      this.revenue = data.data;
    });

    this.orderService.getSumOrders().subscribe((data) => {
      this.orders = data.data;
    });

    this.orderService.getRevenueLastDay(5).subscribe((data) => {
      this.revenueLastDay = data.data;
    });

    this.bookService.getActiveBooks().subscribe((data) => {
      this.booksActive = data.data;
    });

    this.orderService.getTopFiveBooksBestSelling().subscribe((data) => {
      this.bookBestSelling = data.data;
    });
  }
}
