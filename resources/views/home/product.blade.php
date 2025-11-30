<section class="shop_section layout_padding">
    <div class="container">
      <div class="heading_container heading_center">
        <h2>
          Latest Products
        </h2>
      </div>

      <div class="row">

        @foreach($product as $products)
        <div class="col-sm-6 col-md-4 col-lg-3">
          <div class="box">
              <div class="img-box">
                <img src="products/{{$products->image}}" alt="">
              </div>
              <div class="detail-box">
                <h6>
                  {{$products->title}}
                </h6>
                <h6>
                  Price
                  <span>
                    ${{$products->price}}
                  </span>
                </h6>
              </div>
              <div style="padding:15px">
                <a href="{{url('product_details',$products->id)}}" class="btn btn-danger">Details</a>
                <a href="{{url('add_cart',$products->id)}}" class="btn btn-primary">Add to Cart</a>
              </div>
          </div>
        </div>
        @endforeach

      </div>

      <!-- SHOW BUTTON ONLY ON HOME PAGE -->
      @if(request()->is('/')) 
      <div class="text-center mt-4">
        <a href="{{ url('shop') }}" class="btn btn-outline-primary" style="padding:10px 25px; font-size:16px;">
          View All Products
        </a>
      </div>
      @endif

    </div>
</section>
