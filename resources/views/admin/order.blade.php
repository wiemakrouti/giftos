<!DOCTYPE html>
<html>
  <head> 
    @include('admin.css')
    @vite(['resources/css/app.css', 'resources/js/app.js'])

    <style>
        table
        {
            border: 2px solid skyblue;
            text-align: center;
        }
        th
        {
            background-color: skyblue;
            padding: 10px;
            font-size: 18px;
            font-weight: bold;
            text-align: center;
            color: white;
        }
        td
        {
            color: white;
            padding: 10px;
            border: 1px solid skyblue;
        }
        .table_center
        {
            display: flex;
            justify-content: center;
            align-items: center;
        }
    </style>
    </head>
  <body>
    @include('admin.header')
    <div class="d-flex align-items-stretch">
      <!-- Sidebar Navigation-->
      @include('admin.sidebar')
      <!-- Sidebar Navigation end-->
      <div class="page-content">
        <div class="page-header">
          <div class="container-fluid">
        <div class="table_center">
        <table>
            <tr>
                <th>Customer name</th>
                <th>Address</th>
                <th>Phone</th>
                <th>Product title</th>
                <th>Price</th>
                <th>Image</th>
                <th>Status</th>
                <th>Change Status</th>
            </tr>
            @foreach($data as $data)
            <tr>
                <td>{{$data->name}}</td>
                <td>{{$data->rec_address}}</td>
                <td>{{$data->phone}}</td>
                <td>{{$data->product->title}}</td>
                <td>{{$data->product->price}}</td>
                <td><img width="150" src="products/{{$data->product->image}}" ></td>
                <td>
                    @if($data->status == 'in progress')
                    <span style="color:red">{{$data->status}}</span>
                    @elseif ($data->status == 'On the way')
                    <span style="color:skyblue">{{$data->status}}</span>
                    @else
                    <span style="color:yellow">{{$data->status}}</span>
                    @endif
                </td>
                
                <td><a href="{{url('on_the_way',$data->id)}}" class="btn btn-primary">On the way</a>
                    <a href="{{url('delivered',$data->id)}}" class="btn btn-success">Delivered</a></td>                
            </tr>
            @endforeach
        </table>
        </div>
      </div>
    </div>
    <!-- JavaScript files-->
    @include('admin.js')
  </body>
</html>