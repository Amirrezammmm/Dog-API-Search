    $("#searchBtn").click(function() {
      const breed = $("#breedInput").val().toLowerCase().trim();

      if (breed === "") {
        $("#result").html("<p style='color:red;'>لطفاً نژاد را وارد کنید.</p>");
        return;
      }

      const url = `https://dog.ceo/api/breed/${breed}/images/random`;

      $.ajax({
        url: url,
        method: "GET",
        success: function(response) {
          if (response.status === "success") {
            $("#result").html(`<img src="${response.message}" alt="${breed}">`);
          } else {
            $("#result").html("<p style='color:red;'>نژاد یافت نشد!</p>");
          }
        },
        error: function() {
          $("#result").html("<p style='color:red;'>خطا در دریافت اطلاعات.</p>");
        }
      });
    });